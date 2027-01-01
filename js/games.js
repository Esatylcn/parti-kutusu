(function () {
  const App = window.PartiApp;

  function renderPackSelector(gameId, selectedPackId) {
    const packs = App.Store.getPacks(gameId);
    const current = selectedPackId || (packs[0] && packs[0].id) || '';
    return `
      <div style="margin-bottom:12px;">
        <label class="section-label" for="pack-select">Soru / Kelime Paketi</label>
        <select id="pack-select" class="select">
          ${packs.map((p) => `<option value="${App.UI.escapeHtml(p.id)}" ${p.id === current ? 'selected' : ''}>${App.UI.escapeHtml(p.name)} (${p.items.length} öğe)</option>`).join('')}
        </select>
      </div>
    `;
  }

  function renderTeamSelector() {
    const teams = App.Store.getTeams();
    const activeIdx = App.Store.getState().activeTeamIndex;
    return `
      <div style="margin-bottom:14px;">
        <span class="section-label">Aktif Takım</span>
        <div class="chip-group">
          ${teams.map((t, idx) => `
            <button type="button" class="chip ${idx === activeIdx ? 'active' : ''}" data-pick-team="${idx}" style="${idx === activeIdx ? `background:${t.color};border-color:${t.color};` : ''}">
              ${App.UI.escapeHtml(t.name)} (${t.score})
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindTeamSelector(root, rerender) {
    root.querySelectorAll('[data-pick-team]').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.Store.setActiveTeamIndex(Number(btn.dataset.pickTeam));
        App.Audio.tap();
        if (rerender) rerender();
      });
    });
  }

  function checkPackItems(gameId, packId) {
    const pack = App.Store.getPack(gameId, packId);
    if (!pack || !pack.items || pack.items.length === 0) {
      App.Audio.error();
      App.UI.toast('Seçili paket boş! Başka bir paket seç veya Paketlerim sekmesinden içerik ekle.', 'warn');
      return null;
    }
    return pack.items;
  }

  // Reusable Hold-to-Reveal binder (prevents accidental shoulder-peeking in Pass & Play)
  function bindHoldToReveal(cardEl, onFirstPeek) {
    let peeked = false;

    const startHold = (e) => {
      e.preventDefault();
      cardEl.classList.add('holding');
      cardEl.querySelector('.hold-hidden')?.classList.add('hidden');
      cardEl.querySelector('.hold-revealed')?.classList.remove('hidden');
      App.Audio.reveal();
      if (!peeked) {
        peeked = true;
        if (typeof onFirstPeek === 'function') onFirstPeek();
      }
    };

    const endHold = () => {
      cardEl.classList.remove('holding');
      cardEl.querySelector('.hold-hidden')?.classList.remove('hidden');
      cardEl.querySelector('.hold-revealed')?.classList.add('hidden');
    };

    cardEl.addEventListener('pointerdown', startHold);
    cardEl.addEventListener('pointerup', endHold);
    cardEl.addEventListener('pointerleave', endHold);
    cardEl.addEventListener('pointercancel', endHold);
  }

  // =========================================================================
  // 0. TABU (YASAKLI KELİMESİZ ANLAT)
  // =========================================================================
  function launchTaboo(root) {
    let selectedPackId = (App.Store.getPacks('taboo')[0] || {}).id;
    let duration = 60;
    let passLimit = 3; // 0 = unlimited

    function renderSetup() {
      App.UI.runCleanup();
      const packs = App.Store.getPacks('taboo');
      const teams = App.Store.getTeams();
      const activeIdx = App.Store.getState().activeTeamIndex;

      const cardsIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="11" height="15" rx="2"/><path d="M14 7h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6"/></svg>`;
      const timerIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>`;
      const skipIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`;
      const usersIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></svg>`;
      const shieldIcon = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
      const playIcon = `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

      root.innerHTML = `
        <div class="taboo-setup-panel view-enter">
          <div class="taboo-setup-title">
            <span style="color:#a78bfa;display:grid;place-items:center;">${cardsIcon}</span>
            <span>Tabu Ayarları</span>
          </div>

          <label class="taboo-field-label" for="pack-select">
            ${cardsIcon}
            <span>Soru / Kelime Paketi</span>
          </label>
          <div class="taboo-select-wrap">
            <span class="taboo-select-icon">${cardsIcon}</span>
            <select id="pack-select" class="taboo-select">
              ${packs.map((p) => `<option value="${App.UI.escapeHtml(p.id)}" ${p.id === selectedPackId ? 'selected' : ''}>${App.UI.escapeHtml(p.name)} (${p.items.length} öğe)</option>`).join('')}
            </select>
            <svg class="taboo-select-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>

          <div style="margin-bottom:16px;">
            <span class="taboo-field-label">${timerIcon} <span>Tur Süresi</span></span>
            <div class="chip-group">
              ${[60, 90, 120].map((sec) => `<button type="button" class="taboo-chip ${duration === sec ? 'active' : ''}" data-dur="${sec}">${sec} sn</button>`).join('')}
            </div>
          </div>

          <div style="margin-bottom:16px;">
            <span class="taboo-field-label">${skipIcon} <span>Pas Hakkı</span></span>
            <div class="chip-group">
              ${[3, 5, 0].map((lim) => `<button type="button" class="taboo-chip ${passLimit === lim ? 'active' : ''}" data-passlim="${lim}">${lim === 0 ? 'Sınırsız' : lim + ' Pas'}</button>`).join('')}
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <span class="taboo-field-label">${usersIcon} <span>Aktif Takım</span></span>
            <div class="chip-group">
              ${teams.map((t, idx) => `
                <button type="button" class="taboo-team-chip ${idx === activeIdx ? 'active' : ''}" data-pick-team="${idx}" style="--tc:${t.color};">
                  ${shieldIcon}
                  <span>${App.UI.escapeHtml(t.name)} (${t.score})</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="taboo-info-callout">
            Yasaklı 5 kelimeyi kullanmadan anlat!
            <strong style="color:#4ade80;">Sağa kaydır = DOĞRU (+1)</strong>,
            <strong style="color:#fbbf24;">Sola kaydır = PAS</strong>,
            yasaklı kelime söylenirse <strong style="color:#fb7185;">TABU (-1)</strong>.
          </div>

          <button class="taboo-start-btn" id="tb-start">
            ${playIcon}
            <span>Turu Başlat</span>
          </button>
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
      });
      root.querySelectorAll('[data-dur]').forEach((b) => {
        b.addEventListener('click', () => {
          duration = Number(b.dataset.dur);
          App.Audio.tap();
          renderSetup();
        });
      });
      root.querySelectorAll('[data-passlim]').forEach((b) => {
        b.addEventListener('click', () => {
          passLimit = Number(b.dataset.passlim);
          App.Audio.tap();
          renderSetup();
        });
      });
      bindTeamSelector(root, renderSetup);

      root.querySelector('#tb-start').addEventListener('click', () => {
        const items = checkPackItems('taboo', selectedPackId);
        if (!items) return;
        App.Audio.beep(true);
        startPlay(App.UI.smartShuffle('taboo:' + selectedPackId, items), 'taboo:' + selectedPackId);
      });
    }

    function startPlay(deck, deckKey) {
      let idx = 0;
      let timeLeft = duration;
      let passesUsed = 0;
      const results = [];
      let timerId = null;

      function updateRingUI() {
        App.UI.updateTimerRing(root.querySelector('#tb-ring-slot'), timeLeft, duration);
      }

      function getScoreStats() {
        const ok = results.filter((r) => r.status === 'ok').length;
        const taboo = results.filter((r) => r.status === 'taboo').length;
        const pass = results.filter((r) => r.status === 'pass').length;
        return { ok, taboo, pass, net: ok - taboo };
      }

      function renderPlay() {
        const card = deck[idx % deck.length];
        const stats = getScoreStats();
        const passesLeft = passLimit === 0 ? Infinity : Math.max(0, passLimit - passesUsed);

        root.innerHTML = `
          <div class="play-stage">
            <div class="timer-ring-bar">
              <div style="display:flex;align-items:center;gap:12px;">
                <div id="tb-ring-slot">${App.UI.renderTimerRing(timeLeft, duration)}</div>
                <div>
                  <div class="section-label" style="margin:0;">Tabu Turu</div>
                  <div style="font-weight:800;font-size:0.86rem;color:var(--text-secondary);">
                    Pas: ${passLimit === 0 ? 'Sınırsız' : passesLeft + ' kaldı'} · Tabu: ${stats.taboo}
                  </div>
                </div>
              </div>
              <div style="text-align:right;">
                <div class="section-label" style="margin:0;">Net Puan</div>
                <div style="font-size:1.55rem;font-weight:950;color:${stats.net >= 0 ? '#4ade80' : '#ff5470'};">${stats.net}</div>
              </div>
            </div>

            <div class="deck-stage" style="min-height:360px;">
              <div class="deck-ghost g2"></div>
              <div class="deck-ghost g1"></div>
              <div class="swipe-card taboo-card" id="tb-card">
                <div class="swipe-stamp right">DOĞRU</div>
                <div class="swipe-stamp left pass-orange">PAS</div>
                <div class="taboo-main-word">${App.UI.escapeHtml(card.word)}</div>
                <div class="taboo-forbidden-list">
                  ${(card.forbidden || []).map((fw) => `<div class="taboo-forbidden-item">${App.UI.escapeHtml(fw)}</div>`).join('')}
                </div>
                <div class="swipe-hint-row" style="padding-top:6px;">
                  <span>← Pas</span>
                  <span>Doğru →</span>
                </div>
              </div>
            </div>

            <div class="btn-row-3">
              <button class="btn btn-danger" id="tb-taboo">TABU (-1)</button>
              <button class="btn btn-warning" id="tb-pass" ${passesLeft === 0 ? 'disabled' : ''}>PAS${passLimit > 0 ? ` (${passesLeft})` : ''}</button>
              <button class="btn btn-success" id="tb-ok">DOĞRU (+1)</button>
            </div>
            <button class="btn btn-secondary btn-block" id="tb-finish">Turu Bitir</button>
          </div>
        `;

        const advance = (status) => {
          App.UI.markSeen(deckKey, card, deck.length);
          results.push({ word: card.word, status });
          if (status === 'ok') {
            App.Audio.correct();
            App.UI.burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
          } else if (status === 'taboo') {
            App.Audio.error();
          } else {
            passesUsed++;
            App.Audio.pass();
          }
          idx++;
          renderPlay();
        };

        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#tb-card'), {
          leftColorRgb: '249, 115, 22',
          onSwipe(dir) {
            if (dir === 'left' && passesLeft === 0) {
              App.Audio.error();
              App.UI.toast('Pas hakkın bitti!', 'warn');
              renderPlay();
              return;
            }
            advance(dir === 'right' ? 'ok' : 'pass');
          }
        });

        root.querySelector('#tb-ok').addEventListener('click', () => swipeCtrl.trigger('right'));
        root.querySelector('#tb-pass').addEventListener('click', () => {
          if (passesLeft === 0) return;
          swipeCtrl.trigger('left');
        });
        root.querySelector('#tb-taboo').addEventListener('click', () => advance('taboo'));
        root.querySelector('#tb-finish').addEventListener('click', finish);
      }

      function finish() {
        if (timerId) clearInterval(timerId);
        timerId = null;
        App.UI.setCleanup(null);
        const stats = getScoreStats();
        const awardedPoints = Math.max(0, stats.net);
        const team = App.Store.getActiveTeam();
        if (awardedPoints > 0) {
          App.Store.addScore(team.id, awardedPoints);
          App.UI.burstFX(['#22c55e', '#9333ea', '#fbbf24']);
        }
        App.Audio.timeUp();

        root.innerHTML = `
          <div class="panel view-enter">
            <div class="panel-title">Tabu Tur Özeti</div>
            <div class="hero-card" style="min-height:145px;margin-bottom:14px;">
              <div style="font-size:3rem;font-weight:950;color:${awardedPoints > 0 ? '#4ade80' : '#fbbf24'};">+${awardedPoints} Puan</div>
              <div class="hero-card-sub">
                Doğru: <strong>${stats.ok}</strong> · Tabu: <strong>${stats.taboo}</strong> · Pas: <strong>${stats.pass}</strong>
              </div>
              <div class="hero-card-sub">
                <span class="team-dot" style="background:${team.color};vertical-align:middle;"></span> <strong>${App.UI.escapeHtml(team.name)}</strong> hanesine eklendi
              </div>
            </div>
            <div class="list-stack" style="margin-bottom:14px;">
              ${results.length
                ? results.map((r) => `
                    <div class="list-item">
                      <strong>${App.UI.escapeHtml(r.word)}</strong>
                      <span class="badge" style="${r.status === 'ok' ? 'background:rgba(34,197,94,0.2);color:#86efac;' : r.status === 'taboo' ? 'background:rgba(255,59,92,0.24);color:#fda4af;' : 'background:rgba(249,115,22,0.22);color:#fdba74;'}">
                        ${r.status === 'ok' ? 'Doğru (+1)' : r.status === 'taboo' ? 'Tabu (-1)' : 'Pas'}
                      </span>
                    </div>
                  `).join('')
                : '<div class="alert alert-info">Bu turda hiç kart geçilmedi.</div>'}
            </div>
            <div class="btn-row">
              <button class="btn btn-secondary" id="tb-retry">Aynı Takımla</button>
              <button class="btn btn-primary" id="tb-next">Sonraki Takım</button>
            </div>
          </div>
        `;
        root.querySelector('#tb-retry').addEventListener('click', renderSetup);
        root.querySelector('#tb-next').addEventListener('click', () => {
          App.Store.rotateActiveTeam();
          renderSetup();
        });
      }

      App.UI.setCleanup(() => {
        if (timerId) clearInterval(timerId);
      });

      renderPlay();
      timerId = setInterval(() => {
        timeLeft--;
        updateRingUI();
        if (timeLeft <= 5 && timeLeft > 0) App.Audio.beep(timeLeft <= 2);
        if (timeLeft <= 0) finish();
      }, 1000);
    }

    renderSetup();
  }

  // =========================================================================
  // 1. BEN KİMİM? (HEADS UP)
  // =========================================================================
  function launchHeadsUp(root) {
    let huMode = 'celebrities'; // 'celebrities' | 'general'
    let celebScope = 'mixed';   // 'mixed' | 'tr' | 'global'
    const allHuPacks = App.Store.getPacks('headsUp');
    let selectedPackId = (allHuPacks.find((p) => p.id === 'hu-default') || allHuPacks[0] || {}).id;
    let duration = 60;

    function getCelebrityPool() {
      const trItems = App.Store.getPack('headsUp', 'hu-celeb-tr')?.items || (App.CELEBRITIES_DATA?.turkish || []);
      const glItems = App.Store.getPack('headsUp', 'hu-celeb-global')?.items || (App.CELEBRITIES_DATA?.global || []);
      if (celebScope === 'tr') return { items: trItems, label: 'Türk Ünlüleri' };
      if (celebScope === 'global') return { items: glItems, label: 'Global Ünlüler' };
      return { items: [...trItems, ...glItems], label: 'Ünlüler (Türk + Global)' };
    }

    function renderSetup() {
      App.UI.runCleanup();
      const trCount = (App.Store.getPack('headsUp', 'hu-celeb-tr')?.items || []).length;
      const glCount = (App.Store.getPack('headsUp', 'hu-celeb-global')?.items || []).length;

      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Ben Kimim? Ayarları</div>

          <div style="margin-bottom:14px;">
            <span class="section-label">Oyun İçi Mod</span>
            <div class="btn-row">
              <button type="button" class="chip ${huMode === 'celebrities' ? 'active' : ''}" id="hu-mode-celeb" style="padding:11px 12px;text-align:center;">
                Sadece Ünlüler (${trCount + glCount})
              </button>
              <button type="button" class="chip ${huMode === 'general' ? 'active' : ''}" id="hu-mode-gen" style="padding:11px 12px;text-align:center;">
                Genel / Özel Paketler
              </button>
            </div>
          </div>

          ${huMode === 'celebrities' ? `
            <div style="margin-bottom:14px;">
              <span class="section-label">Ünlü Havuzu</span>
              <div class="chip-group">
                <button type="button" class="chip ${celebScope === 'mixed' ? 'active' : ''}" data-cscope="mixed">Karışık (${trCount + glCount})</button>
                <button type="button" class="chip ${celebScope === 'tr' ? 'active' : ''}" data-cscope="tr">Türk Ünlüleri (${trCount})</button>
                <button type="button" class="chip ${celebScope === 'global' ? 'active' : ''}" data-cscope="global">Global (${glCount})</button>
              </div>
            </div>
          ` : renderPackSelector('headsUp', selectedPackId)}

          <div style="margin-bottom:14px;">
            <span class="section-label">Tur Süresi</span>
            <div class="chip-group">
              ${[30, 60, 90, 120].map((sec) => `<button type="button" class="chip ${duration === sec ? 'active' : ''}" data-dur="${sec}">${sec} sn</button>`).join('')}
            </div>
          </div>
          ${renderTeamSelector()}
          <div class="alert alert-info">
            Telefonu yatay tutup alnına koy. <strong>Aşağı eğ = DOĞRU</strong>, <strong>Yukarı eğ = PAS</strong>. Sensör izin vermezse ekranın <strong>sağına dokun = DOĞRU</strong>, <strong>soluna dokun = PAS</strong> otomatik çalışır.
          </div>
          <button class="btn btn-primary btn-lg btn-block" id="hu-start">Oyunu Başlat</button>
        </div>
      `;

      root.querySelector('#hu-mode-celeb').addEventListener('click', () => {
        huMode = 'celebrities';
        App.Audio.tap();
        renderSetup();
      });
      root.querySelector('#hu-mode-gen').addEventListener('click', () => {
        huMode = 'general';
        App.Audio.tap();
        renderSetup();
      });
      root.querySelectorAll('[data-cscope]').forEach((b) => {
        b.addEventListener('click', () => {
          celebScope = b.dataset.cscope;
          App.Audio.tap();
          renderSetup();
        });
      });

      const packSel = root.querySelector('#pack-select');
      if (packSel) {
        packSel.addEventListener('change', (e) => {
          selectedPackId = e.target.value;
        });
      }
      root.querySelectorAll('[data-dur]').forEach((b) => {
        b.addEventListener('click', () => {
          duration = Number(b.dataset.dur);
          App.Audio.tap();
          renderSetup();
        });
      });
      bindTeamSelector(root, renderSetup);

      root.querySelector('#hu-start').addEventListener('click', async () => {
        let items = null;
        if (huMode === 'celebrities') {
          const pool = getCelebrityPool();
          if (!pool.items || pool.items.length === 0) {
            App.Audio.error();
            App.UI.toast('Ünlü havuzu boş! Paketlerim sekmesinden varsayılana dön.', 'warn');
            return;
          }
          items = pool.items;
        } else {
          items = checkPackItems('headsUp', selectedPackId);
          if (!items) return;
        }
        App.Audio.tap();

        let sensorAllowed = false;
        if (typeof DeviceOrientationEvent !== 'undefined') {
          if (typeof DeviceOrientationEvent.requestPermission === 'function') {
            try {
              const res = await DeviceOrientationEvent.requestPermission();
              sensorAllowed = res === 'granted';
              if (!sensorAllowed) {
                App.UI.toast('Sensör izni reddedildi. Dokunmatik mod aktif (Sağ: Doğru, Sol: Pas).', 'warn');
              }
            } catch (_) {
              App.UI.toast('Sensör izni alınamadı. Dokunmatik mod ile oynayabilirsin.', 'warn');
            }
          } else {
            sensorAllowed = true;
          }
        } else {
          App.UI.toast('Sensör desteklenmiyor. Dokunmatik mod aktif.', 'info');
        }

        const huKey = huMode === 'celebrities' ? 'headsUp:celeb:' + celebScope : 'headsUp:' + selectedPackId;
        startRound(App.UI.smartShuffle(huKey, items), sensorAllowed, huKey);
      });
    }

    function startRound(deck, sensorEnabled, deckKey) {
      const overlay = App.UI.$('fullscreen-overlay');
      overlay.classList.remove('hidden');

      let idx = 0;
      let timeLeft = duration;
      let timerId = null;
      let countdownId = null;
      let locked = true;
      let neutralReady = true;
      let neutralSign = 1;
      let calibrated = false;
      const results = [];

      function showCountdown(n) {
        overlay.innerHTML = `
          <div class="hu-screen">
            <div style="font-size:1.15rem;font-weight:800;color:#a1a1aa;margin-bottom:10px;letter-spacing:0.04em;text-transform:uppercase;">Telefonu Alnına Koy</div>
            <div style="font-size:6rem;font-weight:950;color:#fbbf24;animation:popIn 0.25s var(--spring-bounce);">${n}</div>
            <button class="btn btn-secondary" id="hu-cancel-cd" style="margin-top:28px;">İptal</button>
          </div>
        `;
        App.Audio.beep(n === 1);
        overlay.querySelector('#hu-cancel-cd').addEventListener('click', () => {
          App.UI.runCleanup();
          renderSetup();
        });
      }

      function renderPlayScreen(flashClass) {
        const word = deck[idx % deck.length];
        overlay.innerHTML = `
          <div class="hu-screen ${flashClass || ''}">
            <div class="hu-top-strip">
              <span class="badge" style="font-size:1rem;padding:8px 14px;background:rgba(0,0,0,0.5);"><span id="hu-time">${timeLeft}</span> sn</span>
              <span class="badge" style="font-size:1rem;padding:8px 14px;background:rgba(34,197,94,0.28);color:#86efac;">Doğru: ${results.filter((r) => r.ok).length}</span>
              <button class="btn btn-sm btn-secondary" id="hu-exit">Bitir</button>
            </div>
            <div class="hu-touch-zones">
              <div class="hu-zone hu-zone-left" id="hu-left">← PAS (Sol)</div>
              <div class="hu-zone hu-zone-right" id="hu-right">DOĞRU (Sağ) →</div>
            </div>
            <div class="hu-word">${App.UI.escapeHtml(word)}</div>
          </div>
        `;
        overlay.querySelector('#hu-left').addEventListener('click', () => triggerAction(false));
        overlay.querySelector('#hu-right').addEventListener('click', () => triggerAction(true));
        overlay.querySelector('#hu-exit').addEventListener('click', () => finishRound());
      }

      function triggerAction(isCorrect) {
        if (locked) return;
        locked = true;
        neutralReady = false;
        const word = deck[idx % deck.length];
        App.UI.markSeen(deckKey, word, deck.length);
        results.push({ word, ok: isCorrect });
        if (isCorrect) {
          App.Audio.correct();
          App.UI.burstFX(['#4ade80', '#fbbf24', '#ffffff']);
        } else {
          App.Audio.pass();
        }

        idx++;
        renderPlayScreen(isCorrect ? 'flash-correct' : 'flash-pass');
        setTimeout(() => {
          locked = false;
          const scr = overlay.querySelector('.hu-screen');
          if (scr) scr.classList.remove('flash-correct', 'flash-pass');
        }, 520);
      }

      function onOrientation(e) {
        if (locked || e.gamma == null) return;
        const g = e.gamma;
        const absG = Math.abs(g);
        if (!calibrated && absG > 55) {
          neutralSign = g >= 0 ? 1 : -1;
          calibrated = true;
        }
        if (absG > 62) {
          neutralReady = true;
          return;
        }
        if (!neutralReady) return;
        const signed = g * neutralSign;
        if (signed > 16 && signed < 50) {
          triggerAction(true); // Tilt down
        } else if (signed < -16 && signed > -50) {
          triggerAction(false); // Tilt up
        }
      }

      function finishRound() {
        App.UI.runCleanup();
        const correctCount = results.filter((r) => r.ok).length;
        const team = App.Store.getActiveTeam();
        if (correctCount > 0) {
          App.Store.addScore(team.id, correctCount);
          App.UI.burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
        }
        App.Audio.timeUp();
        renderSummary(results, team, correctCount);
      }

      App.UI.setCleanup(() => {
        if (timerId) clearInterval(timerId);
        if (countdownId) clearInterval(countdownId);
        window.removeEventListener('deviceorientation', onOrientation);
      });

      let cd = 3;
      showCountdown(cd);
      countdownId = setInterval(() => {
        cd--;
        if (cd > 0) {
          showCountdown(cd);
        } else {
          clearInterval(countdownId);
          countdownId = null;
          locked = false;
          if (sensorEnabled) {
            window.addEventListener('deviceorientation', onOrientation);
          }
          renderPlayScreen();
          timerId = setInterval(() => {
            timeLeft--;
            const el = overlay.querySelector('#hu-time');
            if (el) el.textContent = timeLeft;
            if (timeLeft <= 5 && timeLeft > 0) App.Audio.beep(timeLeft <= 2);
            if (timeLeft <= 0) finishRound();
          }, 1000);
        }
      }, 1000);
    }

    function renderSummary(results, team, correctCount) {
      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Tur Özeti</div>
          <div class="hero-card" style="min-height:140px;margin-bottom:14px;">
            <div style="font-size:3.2rem;font-weight:950;color:#4ade80;">+${correctCount} Puan</div>
            <div class="hero-card-sub"><span class="team-dot" style="background:${team.color};vertical-align:middle;"></span> <strong>${App.UI.escapeHtml(team.name)}</strong> skoruna eklendi</div>
          </div>
          <div class="list-stack" style="margin-bottom:14px;">
            ${results.length
              ? results.map((r) => `
                  <div class="list-item">
                    <strong>${App.UI.escapeHtml(r.word)}</strong>
                    <span class="badge" style="background:${r.ok ? 'rgba(34,197,94,0.2);color:#86efac;' : 'rgba(249,115,22,0.22);color:#fdba74;'}">${r.ok ? 'Doğru' : 'Pas'}</span>
                  </div>
                `).join('')
              : '<div class="alert alert-info">Bu turda hiç kart geçilmedi.</div>'}
          </div>
          <div class="btn-row">
            <button class="btn btn-secondary" id="hu-again">Aynı Takımla</button>
            <button class="btn btn-primary" id="hu-next-team">Sonraki Takım</button>
          </div>
        </div>
      `;
      root.querySelector('#hu-again').addEventListener('click', () => {
        App.Audio.tap();
        renderSetup();
      });
      root.querySelector('#hu-next-team').addEventListener('click', () => {
        App.Store.rotateActiveTeam();
        App.Audio.tap();
        renderSetup();
      });
    }

    renderSetup();
  }

  // =========================================================================
  // 2. SESSİZ SİNEMA (CHARADES — PHYSICS SWIPE DECK + RING TIMER)
  // =========================================================================
  function launchCharades(root) {
    let selectedPackId = (App.Store.getPacks('charades')[0] || {}).id;
    let duration = 60;

    function renderSetup() {
      App.UI.runCleanup();
      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Sessiz Sinema Ayarları</div>
          ${renderPackSelector('charades', selectedPackId)}
          <div style="margin-bottom:14px;">
            <span class="section-label">Süre Seçimi</span>
            <div class="chip-group">
              ${[60, 90, 120].map((sec) => `<button type="button" class="chip ${duration === sec ? 'active' : ''}" data-dur="${sec}">${sec} sn</button>`).join('')}
            </div>
          </div>
          ${renderTeamSelector()}
          <div class="alert alert-info">
            Kartı <strong>sağa kaydır = DOĞRU</strong>, <strong>sola kaydır = PAS</strong>. İstersen alttaki butonları da kullanabilirsin.
          </div>
          <button class="btn btn-success btn-lg btn-block" id="ch-start">Turu Başlat</button>
        </div>
      `;
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
      });
      root.querySelectorAll('[data-dur]').forEach((b) => {
        b.addEventListener('click', () => {
          duration = Number(b.dataset.dur);
          App.Audio.tap();
          renderSetup();
        });
      });
      bindTeamSelector(root, renderSetup);
      root.querySelector('#ch-start').addEventListener('click', () => {
        const items = checkPackItems('charades', selectedPackId);
        if (!items) return;
        App.Audio.beep(true);
        startPlay(App.UI.smartShuffle('charades:' + selectedPackId, items), 'charades:' + selectedPackId);
      });
    }

    function startPlay(deck, deckKey) {
      let idx = 0;
      let timeLeft = duration;
      const results = [];
      let timerId = null;

      function updateRingUI() {
        App.UI.updateTimerRing(root.querySelector('#ch-ring-slot'), timeLeft, duration);
      }

      function renderPlay() {
        const word = deck[idx % deck.length];
        const correctCount = results.filter((r) => r.ok).length;

        root.innerHTML = `
          <div class="play-stage">
            <div class="timer-ring-bar">
              <div style="display:flex;align-items:center;gap:12px;">
                <div id="ch-ring-slot">${App.UI.renderTimerRing(timeLeft, duration)}</div>
                <div>
                  <div class="section-label" style="margin:0;">Konuşmadan Anlat</div>
                  <div style="font-weight:800;font-size:0.92rem;color:var(--text-secondary);">Sağa: Doğru · Sola: Pas</div>
                </div>
              </div>
              <div style="text-align:right;">
                <div class="section-label" style="margin:0;">Skor</div>
                <div style="font-size:1.55rem;font-weight:950;color:#4ade80;">${correctCount}</div>
              </div>
            </div>

            <div class="deck-stage">
              <div class="deck-ghost g2"></div>
              <div class="deck-ghost g1"></div>
              <div class="swipe-card" id="ch-card">
                <div class="swipe-stamp right">DOĞRU</div>
                <div class="swipe-stamp left pass-orange">PAS</div>
                <div class="hero-card-word" style="margin-top:auto;">${App.UI.escapeHtml(word)}</div>
                <div class="swipe-hint-row">
                  <span>← Sola Pas</span>
                  <span>Sağa Doğru →</span>
                </div>
              </div>
            </div>

            <div class="btn-row">
              <button class="btn btn-warning btn-lg" id="ch-pass">PAS</button>
              <button class="btn btn-success btn-lg" id="ch-ok">DOĞRU</button>
            </div>
            <button class="btn btn-secondary btn-block" id="ch-finish">Turu Erken Bitir</button>
          </div>
        `;

        const handleDecision = (isOk) => {
          App.UI.markSeen(deckKey, word, deck.length);
          results.push({ word, ok: isOk });
          if (isOk) {
            App.Audio.correct();
            App.UI.burstFX(['#22c55e', '#4ade80', '#fbbf24']);
          } else {
            App.Audio.pass();
          }
          idx++;
          renderPlay();
        };

        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#ch-card'), {
          leftColorRgb: '249, 115, 22',
          onSwipe(dir) {
            handleDecision(dir === 'right');
          }
        });

        root.querySelector('#ch-pass').addEventListener('click', () => swipeCtrl.trigger('left'));
        root.querySelector('#ch-ok').addEventListener('click', () => swipeCtrl.trigger('right'));
        root.querySelector('#ch-finish').addEventListener('click', finish);
      }

      function finish() {
        if (timerId) clearInterval(timerId);
        timerId = null;
        App.UI.setCleanup(null);
        const correctCount = results.filter((r) => r.ok).length;
        const team = App.Store.getActiveTeam();
        if (correctCount > 0) {
          App.Store.addScore(team.id, correctCount);
          App.UI.burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
        }
        App.Audio.timeUp();

        root.innerHTML = `
          <div class="panel view-enter">
            <div class="panel-title">Sessiz Sinema Özeti</div>
            <div class="hero-card" style="min-height:130px;margin-bottom:14px;">
              <div style="font-size:3rem;font-weight:950;color:#4ade80;">+${correctCount} Puan</div>
              <div class="hero-card-sub"><span class="team-dot" style="background:${team.color};vertical-align:middle;"></span> <strong>${App.UI.escapeHtml(team.name)}</strong> hanesine işlendi</div>
            </div>
            <div class="list-stack" style="margin-bottom:14px;">
              ${results.length
                ? results.map((r) => `
                    <div class="list-item">
                      <strong>${App.UI.escapeHtml(r.word)}</strong>
                      <span class="badge" style="background:${r.ok ? 'rgba(34,197,94,0.2);color:#86efac;' : 'rgba(249,115,22,0.22);color:#fdba74;'}">${r.ok ? 'Bilindi' : 'Pas'}</span>
                    </div>
                  `).join('')
                : '<div class="alert alert-info">Hiç kelime değerlendirilmedi.</div>'}
            </div>
            <div class="btn-row">
              <button class="btn btn-secondary" id="ch-retry">Tekrar Oyna</button>
              <button class="btn btn-primary" id="ch-next">Sonraki Takım</button>
            </div>
          </div>
        `;
        root.querySelector('#ch-retry').addEventListener('click', renderSetup);
        root.querySelector('#ch-next').addEventListener('click', () => {
          App.Store.rotateActiveTeam();
          renderSetup();
        });
      }

      App.UI.setCleanup(() => {
        if (timerId) clearInterval(timerId);
      });

      renderPlay();
      timerId = setInterval(() => {
        timeLeft--;
        updateRingUI();
        if (timeLeft <= 5 && timeLeft > 0) App.Audio.beep(timeLeft <= 2);
        if (timeLeft <= 0) finish();
      }, 1000);
    }

    renderSetup();
  }

  // =========================================================================
  // 3. SAATLİ BOMBA (HOT BOMB — ELEME MODU & KLASİK MOD)
  // =========================================================================
  function launchHotBomb(root) {
    let selectedPackId = (App.Store.getPacks('hotBomb')[0] || {}).id;
    let hbMode = 'elimination'; // 'elimination' | 'classic'
    let usePlayersClassic = App.Store.getPlayers().length >= 2;
    let livesPerPlayer = 1; // 1 = tek patlamada elenir, 2 = 2 can

    function renderSetup() {
      App.UI.runCleanup();
      const players = App.Store.getPlayers();
      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Saatli Bomba Ayarları</div>

          <div style="margin-bottom:14px;">
            <span class="section-label">Oyun İçi Mod</span>
            <div class="btn-row">
              <button type="button" class="chip ${hbMode === 'elimination' ? 'active' : ''}" id="hb-mode-elim" style="padding:11px 12px;text-align:center;">
                Eleme Modu
              </button>
              <button type="button" class="chip ${hbMode === 'classic' ? 'active' : ''}" id="hb-mode-classic" style="padding:11px 12px;text-align:center;">
                Klasik Serbest
              </button>
            </div>
          </div>

          ${renderPackSelector('hotBomb', selectedPackId)}

          ${hbMode === 'elimination' ? `
            ${players.length < 2
              ? `<div class="alert alert-warn">Eleme Modu için ortak listede en az <strong>2 oyuncu</strong> olmalı (şu an ${players.length} oyuncu var).</div>
                 <button class="btn btn-secondary btn-block" id="hb-go-players" style="margin-bottom:12px;">Oyuncu Ekle</button>`
              : `<div style="margin-bottom:12px;">
                   <span class="section-label">Yarışacak Oyuncular (${players.length} Kişi)</span>
                   <div class="chip-group">
                     ${players.map((p) => `<span class="badge" style="padding:5px 10px;">${App.UI.renderAvatar(p.name)} ${App.UI.escapeHtml(p.name)}</span>`).join('')}
                   </div>
                 </div>
                 <div style="margin-bottom:14px;">
                   <span class="section-label">Eleme Kuralı</span>
                   <div class="chip-group">
                     <button type="button" class="chip ${livesPerPlayer === 1 ? 'active' : ''}" data-lives="1">1 Patlama = Elendi</button>
                     <button type="button" class="chip ${livesPerPlayer === 2 ? 'active' : ''}" data-lives="2">2 Can Hakkı</button>
                   </div>
                 </div>`}
            <div class="alert alert-info">
              Bomba kimin elinde patlarsa elenir; kalan oyuncular yeni kategori ve yeni gizli süreyle devam eder. <strong>Son ayakta kalan kazanır!</strong>
            </div>
          ` : `
            <div class="toggle-row">
              <div>
                <strong>Oyuncu Sırasını Göster</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">Ortak listedeki ${players.length} oyuncuyu sırayla döndür</div>
              </div>
              <button class="switch ${usePlayersClassic ? 'on' : ''}" id="hb-use-p"></button>
            </div>
            <div class="alert alert-warn" style="margin-top:12px;">
              Bomba 15 ile 45 saniye arasında gizli ve rastgele bir anda patlar. Ses açıksa hızlanan tik-tak sesi duyulur.
            </div>
          `}

          <button class="btn btn-danger btn-lg btn-block" id="hb-start" ${hbMode === 'elimination' && players.length < 2 ? 'disabled' : ''}>
            ${hbMode === 'elimination' ? 'Eleme Turunu Başlat' : 'Bombayı Ateşle'}
          </button>
        </div>
      `;

      root.querySelector('#hb-mode-elim').addEventListener('click', () => {
        hbMode = 'elimination';
        App.Audio.tap();
        renderSetup();
      });
      root.querySelector('#hb-mode-classic').addEventListener('click', () => {
        hbMode = 'classic';
        App.Audio.tap();
        renderSetup();
      });
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
      });
      const goPlayers = root.querySelector('#hb-go-players');
      if (goPlayers) goPlayers.addEventListener('click', App.UI.renderPlayersView);
      root.querySelectorAll('[data-lives]').forEach((b) => {
        b.addEventListener('click', () => {
          livesPerPlayer = Number(b.dataset.lives);
          App.Audio.tap();
          renderSetup();
        });
      });
      const useP = root.querySelector('#hb-use-p');
      if (useP) {
        useP.addEventListener('click', () => {
          usePlayersClassic = !usePlayersClassic;
          App.Audio.tap();
          renderSetup();
        });
      }

      root.querySelector('#hb-start').addEventListener('click', () => {
        const items = checkPackItems('hotBomb', selectedPackId);
        if (!items) return;
        const deck = App.UI.smartShuffle('hotBomb:' + selectedPackId, items);
        if (deck[0]) App.UI.markSeen('hotBomb:' + selectedPackId, deck[0], deck.length);
        if (hbMode === 'elimination') {
          const roster = players.map((p) => ({ id: p.id, name: p.name, lives: livesPerPlayer }));
          runEliminationRound(deck, 0, roster, [], 1);
        } else {
          startClassicBomb(deck);
        }
      });
    }

    function runEliminationRound(deck, catStartIdx, roster, eliminatedOrder, roundNum) {
      const alive = roster.filter((p) => p.lives > 0);
      let aliveIdx = Math.floor(Math.random() * alive.length);
      let catIdx = catStartIdx;
      let passCount = 0;
      const fuseMs = 15000 + Math.floor(Math.random() * 30000);
      const startTime = Date.now();
      let tickTimeout = null;
      let exploded = false;

      function scheduleTick() {
        if (exploded) return;
        const elapsed = Date.now() - startTime;
        if (elapsed >= fuseMs) {
          explode();
          return;
        }
        const progress = elapsed / fuseMs;
        App.Audio.tick(progress);
        const orb = root.querySelector('.bomb-orb');
        const ripple = root.querySelector('.bomb-ring-ripple');
        if (orb) orb.style.animationDuration = Math.max(0.16, 0.78 - progress * 0.6) + 's';
        if (ripple) ripple.style.animationDuration = Math.max(0.32, 1.15 - progress * 0.8) + 's';
        const nextDelay = Math.max(120, Math.round(720 - progress * 580));
        tickTimeout = setTimeout(scheduleTick, nextDelay);
      }

      function renderActive() {
        const holder = alive[aliveIdx % alive.length];
        root.innerHTML = `
          <div class="play-stage">
            <div class="panel" style="margin-bottom:0;padding:11px 13px;">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                <span class="badge" style="background:rgba(255,59,92,0.2);color:#fecdd3;">Eleme · Tur ${roundNum}</span>
                <span class="badge">Kalan: ${alive.length}/${roster.length}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${roster.map((p) => {
                  const isOut = p.lives <= 0;
                  const isCurrent = !isOut && p.id === holder.id;
                  return `
                    <span class="badge" style="${isCurrent ? 'background:#ff3b5c;color:#fff;' : isOut ? 'opacity:0.35;text-decoration:line-through;' : ''}">
                      ${App.UI.escapeHtml(p.name)}${livesPerPlayer > 1 && !isOut ? ` (${p.lives})` : ''}
                    </span>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="hero-card" style="min-height:285px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                ${App.UI.renderAvatar(holder.name, true)}
                <span class="badge" style="font-size:0.86rem;background:rgba(255,59,92,0.26);color:#fecdd3;">Bomba Sende: ${App.UI.escapeHtml(holder.name)}</span>
              </div>
              <div class="bomb-visual">
                <div class="bomb-ring-ripple"></div>
                <div class="bomb-orb" aria-hidden="true">${App.Icons.game.hotBomb}</div>
              </div>
              <div class="section-label" style="margin-top:4px;">Kategori</div>
              <div class="hero-card-question">${App.UI.escapeHtml(deck[catIdx % deck.length])}</div>
            </div>

            <button class="btn btn-primary btn-lg btn-block" id="hb-pass">Söyledim, Sıradakine Ver</button>
            <div class="btn-row">
              <button class="btn btn-secondary" id="hb-new-cat">Kategori Değiştir</button>
              <button class="btn btn-ghost" id="hb-stop">Oyunu Bitir</button>
            </div>
          </div>
        `;
        root.querySelector('#hb-pass').addEventListener('click', () => {
          passCount++;
          aliveIdx++;
          App.Audio.tap();
          renderActive();
        });
        root.querySelector('#hb-new-cat').addEventListener('click', () => {
          catIdx++;
          App.Audio.tap();
          renderActive();
        });
        root.querySelector('#hb-stop').addEventListener('click', () => {
          exploded = true;
          if (tickTimeout) clearTimeout(tickTimeout);
          renderSetup();
        });
      }

      function explode() {
        exploded = true;
        if (tickTimeout) clearTimeout(tickTimeout);
        App.UI.setCleanup(null);
        App.Audio.explosion();
        App.UI.burstFX(['#ff3b5c', '#ff7a1a', '#fbbf24', '#ffffff']);

        const victim = alive[aliveIdx % alive.length];
        victim.lives = Math.max(0, victim.lives - 1);
        const wasEliminated = victim.lives === 0;
        if (wasEliminated) {
          eliminatedOrder.push({ name: victim.name, round: roundNum });
        }

        const remaining = roster.filter((p) => p.lives > 0);

        if (remaining.length === 1) {
          const champ = remaining[0];
          setTimeout(() => {
            App.Audio.correct();
            App.UI.burstFX(['#fbbf24', '#22c55e', '#7c5cff', '#ffffff']);
          }, 420);

          const rankings = [
            { place: 1, name: champ.name, status: 'ŞAMPİYON' },
            ...eliminatedOrder.slice().reverse().map((e, i) => ({
              place: i + 2,
              name: e.name,
              status: `${e.round}. turda elendi`
            }))
          ];

          root.innerHTML = `
            <div class="play-stage view-enter">
              <div class="hero-card" style="min-height:240px;border-color:#fbbf24;background:linear-gradient(155deg,#3b1d06 0%,#141522 100%);">
                <span class="badge" style="margin-bottom:12px;background:rgba(251,191,36,0.24);color:#fde68a;">Son Hayatta Kalan · Şampiyon!</span>
                <div style="margin-bottom:10px;transform:scale(1.4);">${App.UI.renderAvatar(champ.name, true)}</div>
                <div class="hero-card-word" style="color:#fde047;">${App.UI.escapeHtml(champ.name)}</div>
                <div class="hero-card-sub">Son patlamada <strong>${App.UI.escapeHtml(victim.name)}</strong> elendi!</div>
              </div>

              <div class="panel" style="margin-bottom:0;">
                <div class="panel-title">Eleme Sıralaması</div>
                <div class="list-stack">
                  ${rankings.map((r) => `
                    <div class="list-item">
                      <div style="display:flex;align-items:center;gap:10px;">
                        <span class="badge" style="${r.place === 1 ? 'background:#fbbf24;color:#1c1917;' : ''}">#${r.place}</span>
                        ${App.UI.renderAvatar(r.name)}
                        <strong>${App.UI.escapeHtml(r.name)}</strong>
                      </div>
                      <span class="badge">${App.UI.escapeHtml(r.status)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <button class="btn btn-primary btn-lg btn-block" id="hb-champ-again">Yeni Eleme Oyunu Başlat</button>
            </div>
          `;
          root.querySelector('#hb-champ-again').addEventListener('click', () => {
            App.Audio.tap();
            renderSetup();
          });
          return;
        }

        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="hero-card bomb-exploded" style="min-height:270px;">
              <div style="width:68px;height:68px;color:#fff;margin-bottom:8px;">${App.Icons.game.hotBomb}</div>
              <div class="hero-card-word" style="color:#fff;">BOMBA PATLADI!</div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:12px;">
                ${App.UI.renderAvatar(victim.name, true)}
                <div style="font-size:1.1rem;font-weight:900;color:#fecdd3;">
                  ${wasEliminated
                    ? `${App.UI.escapeHtml(victim.name)} ELENDİ!`
                    : `${App.UI.escapeHtml(victim.name)} 1 can kaybetti (${victim.lives} canı kaldı)`}
                </div>
              </div>
              <div class="hero-card-sub" style="color:#ffe4e6;">
                Kalan ${remaining.length} oyuncu: <strong>${remaining.map((p) => App.UI.escapeHtml(p.name)).join(', ')}</strong>
              </div>
            </div>

            <button class="btn btn-danger btn-lg btn-block" id="hb-next-elim">
              Kalan ${remaining.length} Kişiyle ${roundNum + 1}. Tura Başla
            </button>
            <button class="btn btn-secondary btn-block" id="hb-quit-elim">Ayarlara Dön</button>
          </div>
        `;
        root.querySelector('#hb-next-elim').addEventListener('click', () => {
          App.Audio.beep(true);
          runEliminationRound(deck, catIdx + 1, roster, eliminatedOrder, roundNum + 1);
        });
        root.querySelector('#hb-quit-elim').addEventListener('click', () => {
          App.Audio.tap();
          renderSetup();
        });
      }

      App.UI.setCleanup(() => {
        exploded = true;
        if (tickTimeout) clearTimeout(tickTimeout);
      });

      renderActive();
      scheduleTick();
    }

    function startClassicBomb(deck) {
      const players = App.Store.getPlayers();
      let pIdx = Math.floor(Math.random() * Math.max(1, players.length));
      let catIdx = 0;
      let passCount = 0;
      const fuseMs = 15000 + Math.floor(Math.random() * 30000);
      const startTime = Date.now();
      let tickTimeout = null;
      let exploded = false;

      function scheduleTick() {
        if (exploded) return;
        const elapsed = Date.now() - startTime;
        if (elapsed >= fuseMs) {
          explode();
          return;
        }
        const progress = elapsed / fuseMs;
        App.Audio.tick(progress);
        const orb = root.querySelector('.bomb-orb');
        const ripple = root.querySelector('.bomb-ring-ripple');
        if (orb) orb.style.animationDuration = Math.max(0.16, 0.78 - progress * 0.6) + 's';
        if (ripple) ripple.style.animationDuration = Math.max(0.32, 1.15 - progress * 0.8) + 's';
        const nextDelay = Math.max(120, Math.round(720 - progress * 580));
        tickTimeout = setTimeout(scheduleTick, nextDelay);
      }

      function renderActive() {
        const holder = usePlayersClassic && players.length ? players[pIdx % players.length].name : null;
        root.innerHTML = `
          <div class="play-stage">
            <div class="hero-card" style="min-height:300px;">
              ${holder
                ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                     ${App.UI.renderAvatar(holder)}
                     <span class="badge" style="background:rgba(255,59,92,0.22);color:#fecdd3;">Sıra: ${App.UI.escapeHtml(holder)}</span>
                   </div>`
                : `<span class="badge" style="margin-bottom:8px;">El Değiştirme: ${passCount}</span>`}
              <div class="bomb-visual">
                <div class="bomb-ring-ripple"></div>
                <div class="bomb-orb" aria-hidden="true">${App.Icons.game.hotBomb}</div>
              </div>
              <div class="section-label" style="margin-top:4px;">Kategori</div>
              <div class="hero-card-question">${App.UI.escapeHtml(deck[catIdx % deck.length])}</div>
            </div>
            <button class="btn btn-primary btn-lg btn-block" id="hb-pass">Söyledim, Sıradakine Ver</button>
            <div class="btn-row">
              <button class="btn btn-secondary" id="hb-new-cat">Kategori Değiştir</button>
              <button class="btn btn-ghost" id="hb-stop">Durdur</button>
            </div>
          </div>
        `;
        root.querySelector('#hb-pass').addEventListener('click', () => {
          passCount++;
          pIdx++;
          App.Audio.tap();
          renderActive();
        });
        root.querySelector('#hb-new-cat').addEventListener('click', () => {
          catIdx++;
          App.Audio.tap();
          renderActive();
        });
        root.querySelector('#hb-stop').addEventListener('click', () => {
          exploded = true;
          if (tickTimeout) clearTimeout(tickTimeout);
          renderSetup();
        });
      }

      function explode() {
        exploded = true;
        if (tickTimeout) clearTimeout(tickTimeout);
        App.UI.setCleanup(null);
        App.Audio.explosion();
        App.UI.burstFX(['#ff3b5c', '#ff7a1a', '#fbbf24', '#ffffff']);
        const holder = usePlayersClassic && players.length ? players[pIdx % players.length].name : null;
        root.innerHTML = `
          <div class="play-stage">
            <div class="hero-card bomb-exploded" style="min-height:300px;">
              <div style="width:76px;height:76px;color:#fff;margin-bottom:10px;">${App.Icons.game.hotBomb}</div>
              <div class="hero-card-word" style="color:#fff;">BOMBA PATLADI!</div>
              <div class="hero-card-sub" style="color:#fecdd3;font-size:1.05rem;">
                ${holder ? `Bomba <strong>${App.UI.escapeHtml(holder)}</strong> elinde patladı!` : `Toplam ${passCount} el değiştirme sonunda patladı!`}
              </div>
            </div>
            <button class="btn btn-danger btn-lg btn-block" id="hb-again">Yeni Tur Başlat</button>
          </div>
        `;
        root.querySelector('#hb-again').addEventListener('click', () => {
          App.Audio.tap();
          renderSetup();
        });
      }

      App.UI.setCleanup(() => {
        exploded = true;
        if (tickTimeout) clearTimeout(tickTimeout);
      });

      renderActive();
      scheduleTick();
    }

    renderSetup();
  }

  // =========================================================================
  // 4. SÜRE AJANI (TIMER IMPOSTOR — HOLD TO REVEAL)
  // =========================================================================
  function launchTimerImpostor(root) {
    let selectedPackId = (App.Store.getPacks('timerImpostor')[0] || {}).id;
    let impostorCount = 1;
    let minTarget = 5;
    let maxTarget = 12;

    function renderSetup() {
      App.UI.runCleanup();
      const players = App.Store.getPlayers();
      if (players.length < 3) {
        root.innerHTML = `
          <div class="panel view-enter">
            <div class="panel-title">Süre Ajanı</div>
            <div class="alert alert-warn">Bu modu oynamak için ortak listede en az <strong>3 oyuncu</strong> olmalı (şu an ${players.length} oyuncu var).</div>
            <button class="btn btn-primary btn-block" id="ti-go-players">Oyuncu Ekle</button>
          </div>
        `;
        root.querySelector('#ti-go-players').addEventListener('click', App.UI.renderPlayersView);
        return;
      }

      if (players.length < 5) impostorCount = 1;

      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Süre Ajanı Ayarları</div>
          <div class="alert alert-info">Oyuncular: <strong>${players.map((p) => App.UI.escapeHtml(p.name)).join(', ')}</strong></div>
          ${renderPackSelector('timerImpostor', selectedPackId)}
          <div style="margin-bottom:12px;">
            <span class="section-label">Ajan Sayısı</span>
            <div class="chip-group">
              <button type="button" class="chip ${impostorCount === 1 ? 'active' : ''}" data-imp="1">1 Ajan</button>
              <button type="button" class="chip ${impostorCount === 2 ? 'active' : ''}" data-imp="2" ${players.length < 5 ? 'disabled' : ''}>2 Ajan (5+ kişi)</button>
            </div>
          </div>
          <div style="margin-bottom:14px;">
            <span class="section-label">Hedef Süre Aralığı</span>
            <div class="chip-group">
              <button type="button" class="chip ${maxTarget === 10 ? 'active' : ''}" data-range="4-10">4 – 10 sn</button>
              <button type="button" class="chip ${maxTarget === 12 ? 'active' : ''}" data-range="5-12">5 – 12 sn</button>
              <button type="button" class="chip ${maxTarget === 15 ? 'active' : ''}" data-range="7-15">7 – 15 sn</button>
            </div>
          </div>
          <button class="btn btn-primary btn-lg btn-block" id="ti-start">Rolleri Dağıt</button>
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
      });
      root.querySelectorAll('[data-imp]').forEach((b) => {
        b.addEventListener('click', () => {
          impostorCount = Number(b.dataset.imp);
          App.Audio.tap();
          renderSetup();
        });
      });
      root.querySelectorAll('[data-range]').forEach((b) => {
        b.addEventListener('click', () => {
          const [mn, mx] = b.dataset.range.split('-').map(Number);
          minTarget = mn;
          maxTarget = mx;
          App.Audio.tap();
          renderSetup();
        });
      });
      root.querySelector('#ti-start').addEventListener('click', () => {
        const prompts = App.Store.getPack('timerImpostor', selectedPackId)?.items || [];
        const promptText = prompts.length ? prompts[Math.floor(Math.random() * prompts.length)] : 'Gözlerini kapat ve içinden say!';
        const targetSeconds = minTarget + Math.floor(Math.random() * (maxTarget - minTarget + 1));
        const shuffledIds = App.UI.shuffle(players.map((p) => p.id));
        const impostorIds = new Set(shuffledIds.slice(0, impostorCount));
        App.Audio.reveal();
        runRevealPhase(players, targetSeconds, impostorIds, promptText);
      });
    }

    function runRevealPhase(players, targetSeconds, impostorIds, promptText) {
      let idx = 0;

      function render() {
        const player = players[idx];
        const isImp = impostorIds.has(player.id);
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="text-align:center;">
              <span class="badge">Aşama 1/2 · Gizli Rol (${idx + 1}/${players.length})</span>
              <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;">
                ${App.UI.renderAvatar(player.name, true)}
                <h2 style="margin:0;font-size:1.5rem;">${App.UI.escapeHtml(player.name)}</h2>
              </div>
              <p style="margin:0;color:var(--text-secondary);font-size:0.84rem;">Telefonu sadece ${App.UI.escapeHtml(player.name)} tutsun!</p>
            </div>

            <div class="secret-card ${isImp ? 'impostor' : ''}" id="ti-card">
              <div class="hold-hidden">
                <div class="hold-ring" style="margin:0 auto 14px;">${App.Icons.fingerprint}</div>
                <div style="font-size:1.15rem;font-weight:900;">Basılı Tutarak Gör</div>
                <div class="hero-card-sub">Parmağını çektiğinde anında gizlenir</div>
              </div>
              <div class="hold-revealed hidden">
                ${isImp
                  ? `<div style="font-size:1.85rem;font-weight:950;color:#fb7185;">AJANSIN!</div>
                     <div class="hero-card-sub">Hedef saniyeyi bilmiyorsun. Diğerlerini izle ve çaktırmadan tahmin et!</div>`
                  : `<div style="font-size:0.9rem;color:#94a3b8;font-weight:800;text-transform:uppercase;">Gizli Hedef Süre</div>
                     <div style="font-size:4.2rem;font-weight:950;color:#38bdf8;line-height:1.1;">${targetSeconds} sn</div>
                     <div class="hero-card-sub">Aklında tut, kimseye belli etme!</div>`}
              </div>
            </div>

            <button class="btn btn-primary btn-lg btn-block" id="ti-next" disabled>
              ${idx + 1 < players.length ? 'Sıradaki Oyuncuya Ver' : 'Gizli Kronometreye Geç'}
            </button>
          </div>
        `;

        const nextBtn = root.querySelector('#ti-next');
        bindHoldToReveal(root.querySelector('#ti-card'), () => {
          nextBtn.disabled = false;
        });

        nextBtn.addEventListener('click', () => {
          App.Audio.tap();
          idx++;
          if (idx < players.length) render();
          else runStopwatchPhase(players, targetSeconds, impostorIds, promptText);
        });
      }

      render();
    }

    function runStopwatchPhase(players, targetSeconds, impostorIds, promptText) {
      let idx = 0;
      let running = false;
      let startMs = 0;
      const records = [];

      function render() {
        const player = players[idx];
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="text-align:center;">
              <span class="badge">Aşama 2/2 · Gizli Kronometre (${idx + 1}/${players.length})</span>
              <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;">
                ${App.UI.renderAvatar(player.name, true)}
                <h2 style="margin:0;font-size:1.55rem;">${App.UI.escapeHtml(player.name)}</h2>
              </div>
              <p style="margin:0;color:var(--text-secondary);font-size:0.85rem;">${App.UI.escapeHtml(promptText)}</p>
            </div>

            <div class="hero-card" style="min-height:220px;">
              <div style="width:62px;height:62px;color:${running ? '#38bdf8' : '#71717a'};margin-bottom:10px;${running ? 'animation:pulseSoft 1s infinite;' : ''}">${App.Icons.game.timerImpostor}</div>
              <div class="hero-card-question">${running ? 'Süre İşliyor... İçinden Say!' : 'Hazırsan Başlat'}</div>
              <div class="hero-card-sub">${running ? 'Hedefe ulaştığını düşündüğün an DURDUR butonuna bas.' : 'Kronometre gizli çalışır, ekranda saniye görünmez.'}</div>
            </div>

            ${!running
              ? `<button class="btn btn-success btn-lg btn-block" id="ti-go">BAŞLAT</button>`
              : `<button class="btn btn-danger btn-lg btn-block" id="ti-stop">DURDUR</button>`}
          </div>
        `;

        if (!running) {
          root.querySelector('#ti-go').addEventListener('click', () => {
            running = true;
            startMs = performance.now();
            App.Audio.beep(true);
            render();
          });
        } else {
          root.querySelector('#ti-stop').addEventListener('click', () => {
            const elapsedSec = (performance.now() - startMs) / 1000;
            records.push({
              player,
              elapsed: elapsedSec,
              diff: elapsedSec - targetSeconds,
              absDiff: Math.abs(elapsedSec - targetSeconds),
              isImpostor: impostorIds.has(player.id)
            });
            running = false;
            App.Audio.correct();
            idx++;
            if (idx < players.length) render();
            else renderResults(records, targetSeconds);
          });
        }
      }

      render();
    }

    function renderResults(records, targetSeconds) {
      let revealImpostor = false;
      let awarded = false;

      function render() {
        const sorted = records.slice().sort((a, b) => a.absDiff - b.absDiff);
        const activeTeam = App.Store.getActiveTeam();
        root.innerHTML = `
          <div class="panel view-enter">
            <div class="panel-title">
              <span>Tur Sonuçları</span>
              <span class="badge" style="background:rgba(56,189,248,0.2);color:#7dd3fc;">Hedef: ${targetSeconds}.00 sn</span>
            </div>
            <table class="data-table">
              <thead>
                <tr>
                  <th>Oyuncu</th>
                  <th>Süre</th>
                  <th>Sapma</th>
                </tr>
              </thead>
              <tbody>
                ${sorted.map((r) => {
                  const sign = r.diff >= 0 ? '+' : '';
                  const color = r.absDiff <= 0.6 ? '#4ade80' : r.absDiff <= 1.8 ? '#fbbf24' : '#fb7185';
                  return `
                    <tr>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px;">
                          ${App.UI.renderAvatar(r.player.name)}
                          <strong>${App.UI.escapeHtml(r.player.name)}</strong>
                          ${revealImpostor && r.isImpostor ? '<span class="badge" style="background:#e11d48;color:#fff;">AJAN</span>' : ''}
                        </div>
                      </td>
                      <td style="font-variant-numeric:tabular-nums;font-weight:700;">${r.elapsed.toFixed(2)} sn</td>
                      <td style="font-variant-numeric:tabular-nums;font-weight:900;color:${color};">${sign}${r.diff.toFixed(2)} sn</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>

            <div class="list-stack" style="margin-top:16px;">
              ${!revealImpostor
                ? `<button class="btn btn-danger btn-block" id="ti-reveal-imp">Ajanı Açıkla</button>`
                : `<div class="alert alert-info">Ajan(lar): <strong>${records.filter((r) => r.isImpostor).map((r) => App.UI.escapeHtml(r.player.name)).join(', ')}</strong></div>
                   ${!awarded ? `<button class="btn btn-success btn-block" id="ti-award">+1 Puan (${App.UI.escapeHtml(activeTeam.name)})</button>` : ''}`}
              <button class="btn btn-primary btn-block" id="ti-again">Yeni Tur Oyna</button>
            </div>
          </div>
        `;

        const revBtn = root.querySelector('#ti-reveal-imp');
        if (revBtn) {
          revBtn.addEventListener('click', () => {
            revealImpostor = true;
            App.Audio.reveal();
            App.UI.burstFX(['#ff3b5c', '#38bdf8', '#fbbf24']);
            render();
          });
        }
        const awardBtn = root.querySelector('#ti-award');
        if (awardBtn) {
          awardBtn.addEventListener('click', () => {
            App.Store.addScore(activeTeam.id, 1);
            awarded = true;
            App.Audio.correct();
            App.UI.toast(`${activeTeam.name} +1 puan kazandı!`, 'success');
            render();
          });
        }
        root.querySelector('#ti-again').addEventListener('click', () => {
          App.Audio.tap();
          renderSetup();
        });
      }

      render();
    }

    renderSetup();
  }

  // =========================================================================
  // 5. DOĞRULUK MU CESARET Mİ? (TRUTH OR DARE)
  // =========================================================================
  function launchTruthOrDare(root) {
    let selectedPackId = (App.Store.getPacks('truthOrDare')[0] || {}).id;
    let levelFilter = 'all';
    let randomOrder = false;
    let playerIndex = 0;
    let currentCard = null;
    let usedIndexes = new Set();

    function getCurrentPlayerName() {
      const players = App.Store.getPlayers();
      if (!players.length) return null;
      return players[playerIndex % players.length].name;
    }

    function pickCard(type) {
      const items = checkPackItems('truthOrDare', selectedPackId);
      if (!items) return;
      const pool = items
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => item.type === type && (levelFilter === 'all' || item.level === levelFilter));

      if (!pool.length) {
        App.Audio.error();
        App.UI.toast('Bu filtrede soru kalmadı! Seviyeyi "Hepsi" yap veya editörden ekle.', 'warn');
        return;
      }

      let fresh = pool.filter(({ idx }) => !usedIndexes.has(idx));
      if (!fresh.length) {
        usedIndexes.clear();
        fresh = pool;
      }
      const chosen = fresh[Math.floor(Math.random() * fresh.length)];
      usedIndexes.add(chosen.idx);
      currentCard = chosen.item;
      App.Audio.reveal();
      render();
    }

    function nextPlayer() {
      const players = App.Store.getPlayers();
      if (players.length > 1) {
        if (randomOrder) {
          let next = playerIndex;
          while (next === playerIndex) {
            next = Math.floor(Math.random() * players.length);
          }
          playerIndex = next;
        } else {
          playerIndex = (playerIndex + 1) % players.length;
        }
      }
      currentCard = null;
      App.Audio.tap();
      render();
    }

    function render() {
      const playerName = getCurrentPlayerName();
      root.innerHTML = `
        <div class="play-stage view-enter">
          <div class="panel" style="margin-bottom:0;">
            ${renderPackSelector('truthOrDare', selectedPackId)}
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <div class="chip-group">
                <button class="chip ${levelFilter === 'all' ? 'active' : ''}" data-lvl="all">Hepsi</button>
                <button class="chip ${levelFilter === 'mild' ? 'active' : ''}" data-lvl="mild">Hafif</button>
                <button class="chip ${levelFilter === 'bold' ? 'active' : ''}" data-lvl="bold">İddialı</button>
              </div>
              <button class="btn btn-sm btn-secondary" id="tod-order">${randomOrder ? 'Rastgele Sıra' : 'Sırayla'}</button>
            </div>
          </div>

          ${!currentCard
            ? `<div class="hero-card" style="min-height:250px;">
                 ${playerName
                   ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                        ${App.UI.renderAvatar(playerName, true)}
                        <span class="badge" style="font-size:0.86rem;background:rgba(251,191,36,0.18);color:#fde68a;">Sıra: ${App.UI.escapeHtml(playerName)}</span>
                      </div>`
                   : `<span class="badge" style="margin-bottom:12px;">Serbest Mod</span>`}
                 <div class="hero-card-question">Hangisini Seçiyorsun?</div>
                 <div class="hero-card-sub">Doğruluk mu, yoksa Cesaret mi?</div>
               </div>
               <div class="btn-row">
                 <button class="btn btn-primary btn-lg" id="tod-truth">DOĞRULUK</button>
                 <button class="btn btn-danger btn-lg" id="tod-dare">CESARET</button>
               </div>`
            : `<div class="deck-stage">
                 <div class="deck-ghost g1"></div>
                 <div class="swipe-card" id="tod-swipe-card" style="border-color:${currentCard.type === 'truth' ? 'rgba(124,92,255,0.55)' : 'rgba(255,59,92,0.55)'};">
                   <div class="swipe-stamp right">TAMAM</div>
                   <div class="swipe-stamp left pass-orange">GEÇ</div>
                   <span class="badge" style="margin-bottom:14px;background:${currentCard.type === 'truth' ? '#6d4aff' : '#e11d48'};color:#fff;">
                     ${currentCard.type === 'truth' ? 'DOĞRULUK' : 'CESARET'} · ${currentCard.level === 'bold' ? 'İddialı' : 'Hafif'}
                   </span>
                   <div class="hero-card-question">${App.UI.escapeHtml(currentCard.text)}</div>
                   <div class="swipe-hint-row">
                     <span>← Kaydırarak Geç</span>
                     <span>Tamamlandı →</span>
                   </div>
                 </div>
               </div>
               <button class="btn btn-success btn-lg btn-block" id="tod-next">Tamamlandı · Sıradaki Kişi</button>`}
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        usedIndexes.clear();
        currentCard = null;
        render();
      });
      root.querySelectorAll('[data-lvl]').forEach((b) => {
        b.addEventListener('click', () => {
          levelFilter = b.dataset.lvl;
          App.Audio.tap();
          render();
        });
      });
      root.querySelector('#tod-order').addEventListener('click', () => {
        randomOrder = !randomOrder;
        App.Audio.tap();
        render();
      });

      const tBtn = root.querySelector('#tod-truth');
      const dBtn = root.querySelector('#tod-dare');
      const nBtn = root.querySelector('#tod-next');
      if (tBtn) tBtn.addEventListener('click', () => pickCard('truth'));
      if (dBtn) dBtn.addEventListener('click', () => pickCard('dare'));
      if (currentCard) {
        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#tod-swipe-card'), {
          leftColorRgb: '249, 115, 22',
          onSwipe(dir) {
            if (dir === 'right') {
              App.Audio.correct();
              App.UI.burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
            }
            nextPlayer();
          }
        });
        if (nBtn) nBtn.addEventListener('click', () => swipeCtrl.trigger('right'));
      }
    }

    render();
  }

  // =========================================================================
  // 6. O MU BU MU? (THIS OR THAT)
  // =========================================================================
  function launchThisOrThat(root) {
    let selectedPackId = (App.Store.getPacks('thisOrThat')[0] || {}).id;
    let deckKey = 'thisOrThat:' + selectedPackId;
    let deck = App.UI.smartShuffle(deckKey, App.Store.getPack('thisOrThat', selectedPackId)?.items || []);
    let idx = 0;
    let picked = null;

    function render() {
      const current = deck[idx % Math.max(1, deck.length)];
      root.innerHTML = `
        <div class="play-stage">
          <div class="panel" style="margin-bottom:0;">
            ${renderPackSelector('thisOrThat', selectedPackId)}
          </div>
          ${!current
            ? `<div class="alert alert-warn">Bu paket boş. Başka paket seç veya Paketlerim sekmesinden soru ekle.</div>`
            : `<div style="display:flex;flex-direction:column;">
                 <button class="tot-option tot-a ${picked === 'a' ? 'selected' : picked === 'b' ? 'dimmed' : ''}" id="tot-a">
                   <span>${App.UI.escapeHtml(current.a)}</span>
                 </button>
                 <div class="vs-pill">VS</div>
                 <button class="tot-option tot-b ${picked === 'b' ? 'selected' : picked === 'a' ? 'dimmed' : ''}" id="tot-b">
                   <span>${App.UI.escapeHtml(current.b)}</span>
                 </button>
               </div>
               <button class="btn ${picked ? 'btn-success' : 'btn-secondary'} btn-lg btn-block" id="tot-next">Sıradaki İkilem</button>`}
        </div>
      `;
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        deck = App.UI.shuffle(App.Store.getPack('thisOrThat', selectedPackId)?.items || []);
        idx = 0;
        picked = null;
        render();
      });
      if (current) {
        root.querySelector('#tot-a').addEventListener('click', (e) => {
          picked = 'a';
          App.Audio.correct();
          App.UI.burstFX(['#3b82f6', '#818cf8', '#fde047'], e.clientX, e.clientY);
          render();
        });
        root.querySelector('#tot-b').addEventListener('click', (e) => {
          picked = 'b';
          App.Audio.correct();
          App.UI.burstFX(['#ec4899', '#f43f5e', '#fde047'], e.clientX, e.clientY);
          render();
        });
        root.querySelector('#tot-next').addEventListener('click', () => {
          App.UI.markSeen(deckKey, current, deck.length);
          idx++;
          picked = null;
          App.Audio.tap();
          render();
        });
      }
    }

    render();
  }

  // =========================================================================
  // 7. RED FLAG / GREEN FLAG (3-WAY PHYSICS SWIPE DECK — ZOR & KLASİK MOD)
  // =========================================================================
  function launchRedGreenFlag(root) {
    let rgfMode = 'hard'; // 'hard' | 'classic'
    const allPacks = App.Store.getPacks('redGreenFlag');
    let selectedPackId = (allPacks.find((p) => p.id === 'rgf-default') || allPacks[0] || {}).id;

    function loadDeck() {
      const targetId = rgfMode === 'hard' ? 'rgf-hard' : selectedPackId;
      const key = 'redGreenFlag:' + targetId;
      const items = App.Store.getPack('redGreenFlag', targetId)?.items || [];
      return { key, deck: App.UI.smartShuffle(key, items) };
    }

    let { key: deckKey, deck } = loadDeck();
    let idx = 0;
    const stats = { red: 0, beige: 0, green: 0 };

    function render() {
      const text = deck[idx % Math.max(1, deck.length)];
      const hardCount = (App.Store.getPack('redGreenFlag', 'rgf-hard')?.items || []).length;
      root.innerHTML = `
        <div class="play-stage">
          <div class="panel" style="margin-bottom:0;">
            <div style="margin-bottom:10px;">
              <span class="section-label">Soru Zorluğu</span>
              <div class="btn-row">
                <button type="button" class="chip ${rgfMode === 'hard' ? 'active' : ''}" id="rgf-mode-hard" style="padding:10px;text-align:center;">
                  Zor / Gri Bölge (${hardCount})
                </button>
                <button type="button" class="chip ${rgfMode === 'classic' ? 'active' : ''}" id="rgf-mode-classic" style="padding:10px;text-align:center;">
                  Klasik / Paketler
                </button>
              </div>
            </div>
            ${rgfMode === 'classic' ? renderPackSelector('redGreenFlag', selectedPackId) : ''}
            <div style="display:flex;justify-content:space-around;font-size:0.84rem;font-weight:900;">
              <span style="color:#ff5470;">RED: ${stats.red}</span>
              <span style="color:#fde047;">BEIGE: ${stats.beige}</span>
              <span style="color:#4ade80;">GREEN: ${stats.green}</span>
            </div>
          </div>

          ${!text
            ? `<div class="alert alert-warn">Seçili paket boş!</div>`
            : `<div class="deck-stage">
                 <div class="deck-ghost g2"></div>
                 <div class="deck-ghost g1"></div>
                 <div class="swipe-card" id="flag-card">
                   <div class="swipe-stamp right">GREEN FLAG</div>
                   <div class="swipe-stamp left">RED FLAG</div>
                   <div class="swipe-stamp up">BEIGE FLAG</div>
                   ${rgfMode === 'hard' ? '<span class="badge" style="margin-bottom:10px;background:rgba(255,59,92,0.2);color:#fda4af;">Zor Mod · Gri Bölge</span>' : ''}
                   <div class="hero-card-question" style="margin-top:auto;">${App.UI.escapeHtml(text)}</div>
                   <div class="swipe-hint-row">
                     <span>← Red</span>
                     <span>↑ Beige</span>
                     <span>Green →</span>
                   </div>
                 </div>
               </div>
               <div class="btn-row-3">
                 <button class="btn btn-danger" id="btn-red">Red Flag</button>
                 <button class="btn btn-warning" id="btn-beige">Beige</button>
                 <button class="btn btn-success" id="btn-green">Green Flag</button>
               </div>`}
        </div>
      `;

      root.querySelector('#rgf-mode-hard').addEventListener('click', () => {
        rgfMode = 'hard';
        ({ key: deckKey, deck } = loadDeck());
        idx = 0;
        App.Audio.tap();
        render();
      });
      root.querySelector('#rgf-mode-classic').addEventListener('click', () => {
        rgfMode = 'classic';
        ({ key: deckKey, deck } = loadDeck());
        idx = 0;
        App.Audio.tap();
        render();
      });

      const packSel = root.querySelector('#pack-select');
      if (packSel) {
        packSel.addEventListener('change', (e) => {
          selectedPackId = e.target.value;
          ({ key: deckKey, deck } = loadDeck());
          idx = 0;
          render();
        });
      }

      if (text) {
        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#flag-card'), {
          allowUp: true,
          leftColorRgb: '255, 59, 92',
          onSwipe(dir) {
            if (dir === 'right') {
              stats.green++;
              App.Audio.correct();
              App.UI.burstFX(['#22c55e', '#4ade80', '#ffffff']);
            } else if (dir === 'left') {
              stats.red++;
              App.Audio.pass();
            } else {
              stats.beige++;
              App.Audio.tap();
            }
            App.UI.markSeen(deckKey, text, deck.length);
            idx++;
            render();
          }
        });

        root.querySelector('#btn-red').addEventListener('click', () => swipeCtrl.trigger('left'));
        root.querySelector('#btn-beige').addEventListener('click', () => swipeCtrl.trigger('up'));
        root.querySelector('#btn-green').addEventListener('click', () => swipeCtrl.trigger('right'));
      }
    }

    render();
  }

  // =========================================================================
  // 8. AJAN KİM? (WHO'S THE SPY — HOLD TO REVEAL)
  // =========================================================================
  function launchWhoIsSpy(root) {
    let selectedPackId = (App.Store.getPacks('whoIsSpy')[0] || {}).id;
    let useSharedPlayers = App.Store.getPlayers().length >= 3;
    let manualCount = 5;
    let spyCount = 1;
    let decoyMode = false;

    function renderSetup() {
      App.UI.runCleanup();
      const shared = App.Store.getPlayers();
      if (useSharedPlayers && shared.length < 3) useSharedPlayers = false;
      const totalPlayers = useSharedPlayers ? shared.length : manualCount;
      if (totalPlayers < 5) spyCount = 1;

      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Ajan Kim? Ayarları</div>
          ${renderPackSelector('whoIsSpy', selectedPackId)}

          <div style="margin-bottom:12px;">
            <span class="section-label">Oyuncu Kaynağı</span>
            <div class="chip-group">
              <button class="chip ${useSharedPlayers ? 'active' : ''}" id="spy-src-shared" ${shared.length < 3 ? 'disabled' : ''}>Ortak Liste (${shared.length})</button>
              <button class="chip ${!useSharedPlayers ? 'active' : ''}" id="spy-src-manual">Sayıyla Oyna (3–10)</button>
            </div>
          </div>

          ${!useSharedPlayers ? `
            <div style="margin-bottom:12px;">
              <span class="section-label">Oyuncu Sayısı: ${manualCount}</span>
              <div class="chip-group">
                ${[3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<button class="chip ${manualCount === n ? 'active' : ''}" data-pcount="${n}">${n}</button>`).join('')}
              </div>
            </div>
          ` : `<div class="alert alert-info">Oyuncular: <strong>${shared.map((p) => App.UI.escapeHtml(p.name)).join(', ')}</strong></div>`}

          <div style="margin-bottom:12px;">
            <span class="section-label">Ajan Sayısı</span>
            <div class="chip-group">
              <button class="chip ${spyCount === 1 ? 'active' : ''}" data-scount="1">1 Ajan</button>
              <button class="chip ${spyCount === 2 ? 'active' : ''}" data-scount="2" ${totalPlayers < 5 ? 'disabled' : ''}>2 Ajan (5+ kişi)</button>
            </div>
          </div>

          <div class="toggle-row">
            <div>
              <strong>Benzer Kelime Modu</strong>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Açıksa ajan "AJANSIN!" yerine benzer bir kelime görür</div>
            </div>
            <button class="switch ${decoyMode ? 'on' : ''}" id="spy-decoy"></button>
          </div>

          <button class="btn btn-primary btn-lg btn-block" style="margin-top:14px;" id="spy-start">Kartları Dağıt</button>
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
      });
      root.querySelector('#spy-src-shared').addEventListener('click', () => {
        useSharedPlayers = true;
        App.Audio.tap();
        renderSetup();
      });
      root.querySelector('#spy-src-manual').addEventListener('click', () => {
        useSharedPlayers = false;
        App.Audio.tap();
        renderSetup();
      });
      root.querySelectorAll('[data-pcount]').forEach((b) => {
        b.addEventListener('click', () => {
          manualCount = Number(b.dataset.pcount);
          App.Audio.tap();
          renderSetup();
        });
      });
      root.querySelectorAll('[data-scount]').forEach((b) => {
        b.addEventListener('click', () => {
          spyCount = Number(b.dataset.scount);
          App.Audio.tap();
          renderSetup();
        });
      });
      root.querySelector('#spy-decoy').addEventListener('click', () => {
        decoyMode = !decoyMode;
        App.Audio.tap();
        renderSetup();
      });

      root.querySelector('#spy-start').addEventListener('click', () => {
        const items = checkPackItems('whoIsSpy', selectedPackId);
        if (!items) return;
        const smart = App.UI.smartShuffle('whoIsSpy:' + selectedPackId, items);
        const pair = smart[0];
        App.UI.markSeen('whoIsSpy:' + selectedPackId, pair, items.length);
        const names = useSharedPlayers
          ? shared.map((p) => p.name)
          : Array.from({ length: manualCount }, (_, i) => `Oyuncu ${i + 1}`);
        const indices = App.UI.shuffle(names.map((_, i) => i));
        const spySet = new Set(indices.slice(0, spyCount));
        App.Audio.reveal();
        runPassCards(names, spySet, pair);
      });
    }

    function runPassCards(names, spySet, pair) {
      let idx = 0;

      function render() {
        const isSpy = spySet.has(idx);
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="text-align:center;">
              <span class="badge">Gizli Kart (${idx + 1}/${names.length})</span>
              <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;">
                ${App.UI.renderAvatar(names[idx], true)}
                <h2 style="margin:0;font-size:1.5rem;">${App.UI.escapeHtml(names[idx])}</h2>
              </div>
              <p style="margin:0;color:var(--text-secondary);font-size:0.84rem;">Kimse bakmadan karta basılı tut!</p>
            </div>

            <div class="secret-card ${isSpy && !decoyMode ? 'impostor' : ''}" id="spy-card">
              <div class="hold-hidden">
                <div class="hold-ring" style="margin:0 auto 14px;">${App.Icons.fingerprint}</div>
                <div style="font-size:1.15rem;font-weight:900;">Basılı Tutarak Gör</div>
                <div class="hero-card-sub">Bıraktığında kart tekrar kapanır</div>
              </div>
              <div class="hold-revealed hidden">
                ${isSpy
                  ? (decoyMode
                    ? `<div style="font-size:0.86rem;color:#94a3b8;font-weight:800;text-transform:uppercase;">Gizli Kelimen</div>
                       <div class="hero-card-word" style="color:#38bdf8;">${App.UI.escapeHtml(pair.decoy)}</div>
                       <div class="hero-card-sub">Dikkatli dinle, acaba herkesin kelimesi aynı mı?</div>`
                    : `<div class="hero-card-word" style="color:#fb7185;">AJANSIN!</div>
                       <div class="hero-card-sub">Kelimeyi bilmiyorsun. İpuçlarını dinleyip kendini gizle!</div>`)
                  : `<div style="font-size:0.86rem;color:#94a3b8;font-weight:800;text-transform:uppercase;">Gizli Kelimen</div>
                     <div class="hero-card-word" style="color:#4ade80;">${App.UI.escapeHtml(pair.word)}</div>
                     <div class="hero-card-sub">Çok açık etmeden ipucu ver!</div>`}
              </div>
            </div>

            <button class="btn btn-primary btn-lg btn-block" id="spy-next" disabled>
              ${idx + 1 < names.length ? 'Sıradakine Ver' : 'Oylama Ekranına Geç'}
            </button>
          </div>
        `;

        const nextBtn = root.querySelector('#spy-next');
        bindHoldToReveal(root.querySelector('#spy-card'), () => {
          nextBtn.disabled = false;
        });

        nextBtn.addEventListener('click', () => {
          App.Audio.tap();
          idx++;
          if (idx < names.length) render();
          else runVoting(names, spySet, pair);
        });
      }

      render();
    }

    function runVoting(names, spySet, pair) {
      let eliminated = new Set();
      let awarded = false;

      function render(lastVoted) {
        const remainingSpies = [...spySet].filter((i) => !eliminated.has(i));
        const spiesFound = remainingSpies.length === 0;
        const activeTeam = App.Store.getActiveTeam();

        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel">
              <div class="panel-title">Oylama Ekranı</div>
              <p style="margin:0 0 12px;font-size:0.86rem;color:var(--text-secondary);">Herkes tek kelimelik ipucunu verdikten sonra şüphelendiğiniz kişiye dokunun.</p>
              ${lastVoted !== undefined ? `
                <div class="alert ${spySet.has(lastVoted) ? 'alert-info' : 'alert-danger'}">
                  <strong>${App.UI.escapeHtml(names[lastVoted])}</strong> ${spySet.has(lastVoted) ? 'AJANDI! Harika tahmin!' : 'Masumdu! Ajan hâlâ aranızda...'}
                </div>
              ` : ''}

              ${spiesFound ? `
                <div class="hero-card" style="min-height:165px;margin-bottom:14px;">
                  <div class="hero-card-question" style="color:#4ade80;">Tüm Ajanlar Yakalandı!</div>
                  <div class="hero-card-sub">Kelime: <strong>${App.UI.escapeHtml(pair.word)}</strong>${decoyMode ? ` · Ajan Kelimesi: <strong>${App.UI.escapeHtml(pair.decoy)}</strong>` : ''}</div>
                </div>
                <div class="list-stack">
                  ${!awarded ? `<button class="btn btn-success btn-block" id="spy-award">+1 Puan (${App.UI.escapeHtml(activeTeam.name)})</button>` : ''}
                  <button class="btn btn-primary btn-lg btn-block" id="spy-new">Yeni Tur Başlat</button>
                </div>
              ` : `
                <div class="list-stack" style="margin-bottom:14px;">
                  ${names.map((name, i) => `
                    <button class="list-item" data-vote="${i}" ${eliminated.has(i) ? 'disabled style="opacity:0.42;"' : ''}>
                      <div style="display:flex;align-items:center;gap:10px;">
                        ${App.UI.renderAvatar(name)}
                        <strong>${App.UI.escapeHtml(name)}</strong>
                      </div>
                      <span class="badge">${eliminated.has(i) ? (spySet.has(i) ? 'Ajan (Elendi)' : 'Masum') : 'Oyla'}</span>
                    </button>
                  `).join('')}
                </div>
                <button class="btn btn-secondary btn-block" id="spy-reveal-all">Ajanları Göster & Bitir</button>
              `}
            </div>
          </div>
        `;

        root.querySelectorAll('[data-vote]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const target = Number(btn.dataset.vote);
            eliminated.add(target);
            if (spySet.has(target)) {
              App.Audio.correct();
              App.UI.burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
            } else {
              App.Audio.error();
            }
            render(target);
          });
        });

        const revAll = root.querySelector('#spy-reveal-all');
        if (revAll) {
          revAll.addEventListener('click', () => {
            spySet.forEach((i) => eliminated.add(i));
            App.Audio.reveal();
            render();
          });
        }
        const awardBtn = root.querySelector('#spy-award');
        if (awardBtn) {
          awardBtn.addEventListener('click', () => {
            App.Store.addScore(activeTeam.id, 1);
            awarded = true;
            App.Audio.correct();
            App.UI.toast(`${activeTeam.name} +1 puan kazandı!`, 'success');
            render();
          });
        }
        const newBtn = root.querySelector('#spy-new');
        if (newBtn) {
          newBtn.addEventListener('click', () => {
            App.Audio.tap();
            renderSetup();
          });
        }
      }

      render();
    }

    renderSetup();
  }

  // =========================================================================
  // 9. EN ÇOK KİM? (MOST LIKELY TO — SWIPEABLE CARD DECK)
  // =========================================================================
  function launchMostLikelyTo(root) {
    let selectedPackId = (App.Store.getPacks('mostLikelyTo')[0] || {}).id;
    let deckKey = 'mostLikelyTo:' + selectedPackId;
    let deck = App.UI.smartShuffle(deckKey, App.Store.getPack('mostLikelyTo', selectedPackId)?.items || []);
    let idx = 0;

    function render() {
      const q = deck[idx % Math.max(1, deck.length)];
      root.innerHTML = `
        <div class="play-stage">
          <div class="panel" style="margin-bottom:0;">
            ${renderPackSelector('mostLikelyTo', selectedPackId)}
          </div>
          ${!q
            ? `<div class="alert alert-warn">Seçili paket boş!</div>`
            : `<div class="deck-stage">
                 <div class="deck-ghost g2"></div>
                 <div class="deck-ghost g1"></div>
                 <div class="swipe-card" id="mlt-card" style="background:linear-gradient(155deg,#3b0764 0%,#161229 100%);border-color:rgba(236,72,153,0.38);">
                   <div class="swipe-stamp right">SONRAKİ</div>
                   <div class="swipe-stamp left pass-orange">SONRAKİ</div>
                   <span class="badge" style="margin-bottom:14px;">3... 2... 1... Göster! · ${(idx % deck.length) + 1}/${deck.length}</span>
                   <div class="hero-card-question">${App.UI.escapeHtml(q)}</div>
                   <div class="swipe-hint-row">
                     <span>← Kaydır</span>
                     <span>Kaydır →</span>
                   </div>
                 </div>
               </div>
               <div class="btn-row">
                 <button class="btn btn-secondary btn-lg" id="mlt-shuffle">Karıştır</button>
                 <button class="btn btn-primary btn-lg" id="mlt-next">Sıradaki Kart</button>
               </div>`}
        </div>
      `;
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        deck = App.UI.shuffle(App.Store.getPack('mostLikelyTo', selectedPackId)?.items || []);
        idx = 0;
        render();
      });
      if (q) {
        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#mlt-card'), {
          leftColorRgb: '236, 72, 153',
          onSwipe() {
            App.UI.markSeen(deckKey, q, deck.length);
            idx++;
            App.Audio.tap();
            render();
          }
        });
        root.querySelector('#mlt-next').addEventListener('click', () => swipeCtrl.trigger('right'));
        root.querySelector('#mlt-shuffle').addEventListener('click', () => {
          deck = App.UI.shuffle(deck);
          idx = 0;
          App.Audio.reveal();
          render();
        });
      }
    }

    render();
  }

  // =========================================================================
  // 10. 20$ AÇIK ARTIRMA (2 TAKIM REKABETİ — AUCTION DRAFT)
  // =========================================================================
  function launchDraft20(root) {
    let selectedPackId = (App.Store.getPacks('draft20')[0] || {}).id;
    let selectedThemeIdx = -1; // -1 = Rastgele
    let startingBudget = 20;
    let itemCount = 10;
    let teamAIdx = 0;
    let teamBIdx = 1;

    function renderSetup() {
      App.UI.runCleanup();
      const teams = App.Store.getTeams();
      if (teamAIdx >= teams.length) teamAIdx = 0;
      if (teamBIdx >= teams.length || teamBIdx === teamAIdx) teamBIdx = (teamAIdx + 1) % teams.length;
      const themes = App.Store.getPack('draft20', selectedPackId)?.items || [];

      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">20$ Açık Artırma Ayarları</div>
          ${renderPackSelector('draft20', selectedPackId)}

          <div style="margin-bottom:12px;">
            <label class="section-label" for="auc-theme">Tema Seçimi (${themes.length} Tema)</label>
            <select id="auc-theme" class="select">
              <option value="-1" ${selectedThemeIdx === -1 ? 'selected' : ''}>Rastgele Sürpriz Tema</option>
              ${themes.map((t, i) => `<option value="${i}" ${selectedThemeIdx === i ? 'selected' : ''}>${App.UI.escapeHtml(t.theme)}</option>`).join('')}
            </select>
          </div>

          <div class="btn-row" style="margin-bottom:12px;">
            <div>
              <label class="section-label" for="auc-t1">1. Takım</label>
              <select id="auc-t1" class="select">
                ${teams.map((t, i) => `<option value="${i}" ${i === teamAIdx ? 'selected' : ''}>${App.UI.escapeHtml(t.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="section-label" for="auc-t2">2. Takım</label>
              <select id="auc-t2" class="select">
                ${teams.map((t, i) => `<option value="${i}" ${i === teamBIdx ? 'selected' : ''}>${App.UI.escapeHtml(t.name)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div style="margin-bottom:12px;">
            <span class="section-label">Takım Başı Bütçe</span>
            <div class="chip-group">
              ${[15, 20, 25, 30].map((b) => `<button type="button" class="chip ${startingBudget === b ? 'active' : ''}" data-bud="${b}">${b}$</button>`).join('')}
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <span class="section-label">Açık Artırmaya Çıkacak Ürün Sayısı</span>
            <div class="chip-group">
              ${[8, 10, 12].map((cnt) => `<button type="button" class="chip ${itemCount === cnt ? 'active' : ''}" data-cnt="${cnt}">${cnt} Ürün</button>`).join('')}
            </div>
          </div>

          <div class="alert alert-info">
            Ürünler önceden listelenmez, <strong>tek tek sahneye çıkar</strong>! İki takım fiyat artırarak kapışır; finalde kurduğunuz kadroları karşılaştırıp kazananı siz seçersiniz.
          </div>
          <button class="btn btn-success btn-lg btn-block" id="auc-start">Açık Artırmayı Başlat</button>
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        selectedThemeIdx = -1;
        renderSetup();
      });
      root.querySelector('#auc-theme').addEventListener('change', (e) => {
        selectedThemeIdx = Number(e.target.value);
      });
      root.querySelector('#auc-t1').addEventListener('change', (e) => {
        teamAIdx = Number(e.target.value);
        if (teamAIdx === teamBIdx) teamBIdx = (teamAIdx + 1) % teams.length;
        renderSetup();
      });
      root.querySelector('#auc-t2').addEventListener('change', (e) => {
        teamBIdx = Number(e.target.value);
        if (teamBIdx === teamAIdx) teamAIdx = (teamBIdx + 1) % teams.length;
        renderSetup();
      });
      root.querySelectorAll('[data-bud]').forEach((b) => {
        b.addEventListener('click', () => {
          startingBudget = Number(b.dataset.bud);
          App.Audio.tap();
          renderSetup();
        });
      });
      root.querySelectorAll('[data-cnt]').forEach((b) => {
        b.addEventListener('click', () => {
          itemCount = Number(b.dataset.cnt);
          App.Audio.tap();
          renderSetup();
        });
      });

      root.querySelector('#auc-start').addEventListener('click', () => {
        const items = checkPackItems('draft20', selectedPackId);
        if (!items) return;
        const themeObj = selectedThemeIdx >= 0 && items[selectedThemeIdx]
          ? items[selectedThemeIdx]
          : items[Math.floor(Math.random() * items.length)];
        const pool = App.UI.shuffle(themeObj.options || []).slice(0, Math.min(itemCount, (themeObj.options || []).length));
        if (!pool.length) {
          App.UI.toast('Bu temada açık artırma ürünü yok!', 'warn');
          return;
        }
        App.Audio.beep(true);
        runAuction(themeObj.theme, pool, teams[teamAIdx], teams[teamBIdx]);
      });
    }

    function runAuction(themeTitle, lotQueue, team1Meta, team2Meta) {
      const state = {
        lotIndex: 0,
        currentBid: 0,
        leadingTeam: null, // 0 or 1
        bidHistory: [],
        rosters: [
          { meta: team1Meta, budget: startingBudget, items: [] },
          { meta: team2Meta, budget: startingBudget, items: [] }
        ]
      };

      function placeBid(teamSlot, increment) {
        const nextAmount = state.currentBid + increment;
        const team = state.rosters[teamSlot];
        if (nextAmount > team.budget) {
          App.Audio.error();
          App.UI.toast(`${team.meta.name} bütçesi yetmiyor! (Kalan: ${team.budget}$)`, 'warn');
          return;
        }
        state.bidHistory.push({ bid: state.currentBid, leader: state.leadingTeam });
        state.currentBid = nextAmount;
        state.leadingTeam = teamSlot;
        App.Audio.beep(increment > 1);
        renderAuction();
      }

      function undoBid() {
        if (!state.bidHistory.length) return;
        const prev = state.bidHistory.pop();
        state.currentBid = prev.bid;
        state.leadingTeam = prev.leader;
        App.Audio.tap();
        renderAuction();
      }

      function settleLot() {
        const lot = lotQueue[state.lotIndex];
        if (state.leadingTeam !== null && state.currentBid > 0) {
          const winner = state.rosters[state.leadingTeam];
          winner.budget -= state.currentBid;
          winner.items.push({
            name: lot.name,
            tag: lot.tag || '',
            desc: lot.desc || '',
            price: state.currentBid
          });
          App.Audio.correct();
          App.UI.burstFX([winner.meta.color, '#fbbf24', '#ffffff']);
          App.UI.toast(`${lot.name} → ${winner.meta.name} (${state.currentBid}$)`, 'success');
        } else {
          App.Audio.pass();
          App.UI.toast(`${lot.name} pas geçildi.`, 'info');
        }

        state.lotIndex++;
        state.currentBid = 0;
        state.leadingTeam = null;
        state.bidHistory = [];

        const bothBroke = state.rosters[0].budget <= 0 && state.rosters[1].budget <= 0;
        if (state.lotIndex >= lotQueue.length || bothBroke) {
          renderFinalVerdict(themeTitle, state.rosters);
        } else {
          renderAuction();
        }
      }

      function renderAuction() {
        const lot = lotQueue[state.lotIndex];
        const t0 = state.rosters[0];
        const t1 = state.rosters[1];
        const leaderName = state.leadingTeam !== null ? state.rosters[state.leadingTeam].meta.name : null;
        const leaderColor = state.leadingTeam !== null ? state.rosters[state.leadingTeam].meta.color : null;

        const renderTeamBox = (slot, team) => {
          const isLeading = state.leadingTeam === slot;
          const canPlus1 = !isLeading && (state.currentBid + 1) <= team.budget;
          const canPlus2 = !isLeading && (state.currentBid + 2) <= team.budget;
          const canPlus5 = !isLeading && (state.currentBid + 5) <= team.budget;
          return `
            <div class="auction-team-controls" style="border-color:${isLeading ? team.meta.color : 'var(--border-subtle)'};">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <span style="display:flex;align-items:center;gap:6px;font-weight:900;font-size:0.86rem;min-width:0;">
                  <span class="team-dot" style="background:${team.meta.color};"></span>
                  <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${App.UI.escapeHtml(team.meta.name)}</span>
                </span>
              </div>
              <button class="btn btn-sm btn-block" data-bid="${slot}" data-inc="1" ${!canPlus1 ? 'disabled' : ''} style="background:${team.meta.color};color:#fff;">
                +1$ (${state.currentBid + 1}$)
              </button>
              <div class="btn-row" style="gap:6px;">
                <button class="btn btn-sm btn-secondary" data-bid="${slot}" data-inc="2" ${!canPlus2 ? 'disabled' : ''}>+2$</button>
                <button class="btn btn-sm btn-secondary" data-bid="${slot}" data-inc="5" ${!canPlus5 ? 'disabled' : ''}>+5$</button>
              </div>
            </div>
          `;
        };

        root.innerHTML = `
          <div class="play-stage">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="badge" style="background:rgba(124,92,255,0.2);color:#c4b5fd;">${App.UI.escapeHtml(themeTitle)}</span>
              <span class="badge">Ürün ${state.lotIndex + 1} / ${lotQueue.length}</span>
            </div>

            <div class="auction-teams-bar">
              ${[t0, t1].map((t, i) => `
                <div class="auction-team-card ${state.leadingTeam === i ? 'leading' : ''}" style="border-color:${state.leadingTeam === i ? t.meta.color : 'var(--border-subtle)'};">
                  <div style="display:flex;align-items:center;gap:7px;margin-bottom:4px;">
                    <span class="team-dot" style="background:${t.meta.color};"></span>
                    <strong style="font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${App.UI.escapeHtml(t.meta.name)}</strong>
                  </div>
                  <div style="display:flex;align-items:baseline;justify-content:space-between;">
                    <span style="font-size:1.5rem;font-weight:950;color:#4ade80;font-variant-numeric:tabular-nums;">${t.budget}$</span>
                    <span style="font-size:0.74rem;font-weight:700;color:var(--text-secondary);">${t.items.length} ürün</span>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="auction-stage-card" style="border-color:${leaderColor || 'var(--border-strong)'};">
              ${lot.tag ? `<span class="badge" style="margin-bottom:10px;background:rgba(255,255,255,0.1);">${App.UI.escapeHtml(lot.tag)}</span>` : ''}
              <div class="hero-card-question" style="font-size:clamp(1.45rem,5.8vw,2.1rem);">${App.UI.escapeHtml(lot.name)}</div>
              ${lot.desc ? `<div class="hero-card-sub">${App.UI.escapeHtml(lot.desc)}</div>` : ''}

              <div class="auction-bid-box">
                <div>
                  <div style="font-size:0.68rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#fde68a;">
                    ${leaderName ? `En Yüksek Teklif · ${App.UI.escapeHtml(leaderName)}` : 'Açılış Teklifi Bekleniyor'}
                  </div>
                  <div class="auction-bid-amount">${state.currentBid}$</div>
                </div>
              </div>
            </div>

            <div class="auction-bid-controls">
              ${renderTeamBox(0, t0)}
              ${renderTeamBox(1, t1)}
            </div>

            <div style="display:flex;gap:8px;">
              ${state.bidHistory.length ? `<button class="btn btn-secondary" id="auc-undo" style="flex:0 0 auto;">Geri Al</button>` : ''}
              <button class="btn ${state.currentBid > 0 ? 'btn-success' : 'btn-secondary'} btn-lg" id="auc-sell" style="flex:1;">
                ${state.currentBid > 0 ? `SATILDI! (${state.currentBid}$ · ${App.UI.escapeHtml(leaderName)})` : 'Teklif Yok · Ürünü Geç'}
              </button>
            </div>
          </div>
        `;

        root.querySelectorAll('[data-bid]').forEach((btn) => {
          btn.addEventListener('click', () => {
            placeBid(Number(btn.dataset.bid), Number(btn.dataset.inc));
          });
        });
        const undoBtn = root.querySelector('#auc-undo');
        if (undoBtn) undoBtn.addEventListener('click', undoBid);
        root.querySelector('#auc-sell').addEventListener('click', settleLot);
      }

      renderAuction();
    }

    function renderFinalVerdict(themeTitle, rosters) {
      let decidedWinner = null;

      function render() {
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="margin-bottom:0;text-align:center;">
              <span class="badge" style="margin-bottom:6px;background:rgba(251,191,36,0.18);color:#fde68a;">Açık Artırma Bitti</span>
              <h2 style="margin:0 0 4px;font-size:1.25rem;">${App.UI.escapeHtml(themeTitle)}</h2>
              <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">İki takımın kadrosunu karşılaştırın ve kimin daha güçlü olduğuna siz karar verin!</p>
            </div>

            <div class="auction-compare-grid">
              ${rosters.map((r, idx) => `
                <div class="panel" style="margin-bottom:0;border-color:${decidedWinner === idx ? r.meta.color : 'var(--border-subtle)'};">
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span class="team-dot" style="background:${r.meta.color};width:14px;height:14px;"></span>
                      <strong>${App.UI.escapeHtml(r.meta.name)}</strong>
                    </div>
                    <span class="badge">Kalan: ${r.budget}$</span>
                  </div>
                  ${r.items.length
                    ? `<div class="list-stack">
                         ${r.items.map((it) => `
                           <div class="list-item" style="padding:9px 11px;">
                             <div style="min-width:0;">
                               <div style="font-weight:800;font-size:0.88rem;">${App.UI.escapeHtml(it.name)}</div>
                               ${it.tag ? `<div style="font-size:0.72rem;color:var(--text-secondary);">${App.UI.escapeHtml(it.tag)}</div>` : ''}
                             </div>
                             <span class="draft-price">${it.price}$</span>
                           </div>
                         `).join('')}
                       </div>`
                    : `<div class="alert alert-warn" style="margin:0;">Bu takım hiç ürün almadı.</div>`}
                </div>
              `).join('')}
            </div>

            ${decidedWinner === null
              ? `<div class="panel" style="margin-bottom:0;">
                   <span class="section-label">Kazananı Siz Seçin (+1 Puan)</span>
                   <div class="btn-row">
                     <button class="btn" id="auc-win-0" style="background:${rosters[0].meta.color};color:#fff;">${App.UI.escapeHtml(rosters[0].meta.name)} Kazandı</button>
                     <button class="btn" id="auc-win-1" style="background:${rosters[1].meta.color};color:#fff;">${App.UI.escapeHtml(rosters[1].meta.name)} Kazandı</button>
                   </div>
                 </div>`
              : `<div class="alert alert-info" style="text-align:center;margin-bottom:0;">
                   Kazanan: <strong>${App.UI.escapeHtml(rosters[decidedWinner].meta.name)}</strong> (+1 puan Skor Tablosuna işlendi!)
                 </div>`}

            <button class="btn btn-primary btn-lg btn-block" id="auc-new">Yeni Açık Artırma Başlat</button>
          </div>
        `;

        const w0 = root.querySelector('#auc-win-0');
        const w1 = root.querySelector('#auc-win-1');
        if (w0) {
          w0.addEventListener('click', () => {
            decidedWinner = 0;
            App.Store.addScore(rosters[0].meta.id, 1);
            App.Audio.correct();
            App.UI.burstFX([rosters[0].meta.color, '#fbbf24', '#22c55e']);
            render();
          });
        }
        if (w1) {
          w1.addEventListener('click', () => {
            decidedWinner = 1;
            App.Store.addScore(rosters[1].meta.id, 1);
            App.Audio.correct();
            App.UI.burstFX([rosters[1].meta.color, '#fbbf24', '#22c55e']);
            render();
          });
        }
        root.querySelector('#auc-new').addEventListener('click', () => {
          App.Audio.tap();
          renderSetup();
        });
      }

      render();
    }

    renderSetup();
  }

  // =========================================================================
  // 11. SADECE YANLIŞ CEVAPLAR (WRONG ANSWERS — 5s RING + SWIPE DECK)
  // =========================================================================
  function launchWrongAnswers(root) {
    let selectedPackId = (App.Store.getPacks('wrongAnswers')[0] || {}).id;
    let deckKey = 'wrongAnswers:' + selectedPackId;
    let deck = App.UI.smartShuffle(deckKey, App.Store.getPack('wrongAnswers', selectedPackId)?.items || []);
    let idx = 0;
    let timerEnabled = true;
    let timeLeft = 5;
    let timerId = null;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function updateRingUI() {
      App.UI.updateTimerRing(root.querySelector('#wa-ring-slot'), timeLeft, 5);
      const status = root.querySelector('#wa-status');
      if (status) status.textContent = timeLeft > 0 ? 'Doğruyu söylemek yasak!' : 'SÜRE DOLDU!';
    }

    function startTimer() {
      stopTimer();
      if (!timerEnabled) return;
      timeLeft = 5;
      updateRingUI();
      timerId = setInterval(() => {
        timeLeft--;
        updateRingUI();
        if (timeLeft > 0 && timeLeft <= 3) App.Audio.beep(timeLeft === 1);
        if (timeLeft <= 0) {
          stopTimer();
          App.Audio.timeUp();
        }
      }, 1000);
    }

    App.UI.setCleanup(stopTimer);

    function render() {
      const q = deck[idx % Math.max(1, deck.length)];
      root.innerHTML = `
        <div class="play-stage">
          <div class="panel" style="margin-bottom:0;">
            ${renderPackSelector('wrongAnswers', selectedPackId)}
            <div class="toggle-row" style="padding-bottom:0;">
              <div>
                <strong>5 Saniyelik Hızlı Sayaç</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">Her yeni soruda 5 sn geri sayım başlar</div>
              </div>
              <button class="switch ${timerEnabled ? 'on' : ''}" id="wa-toggle"></button>
            </div>
          </div>

          ${!q
            ? `<div class="alert alert-warn">Seçili paket boş!</div>`
            : `${timerEnabled ? `
                <div class="timer-ring-bar">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <div id="wa-ring-slot">${App.UI.renderTimerRing(timeLeft, 5)}</div>
                    <div>
                      <div class="section-label" style="margin:0;">Hızlı Cevap</div>
                      <div id="wa-status" style="font-weight:800;font-size:0.9rem;color:var(--text-secondary);">Doğruyu söylemek yasak!</div>
                    </div>
                  </div>
                </div>
              ` : ''}
              <div class="deck-stage">
                <div class="deck-ghost g2"></div>
                <div class="deck-ghost g1"></div>
                <div class="swipe-card" id="wa-card" style="background:linear-gradient(155deg,#431407 0%,#16141f 100%);border-color:rgba(249,115,22,0.4);">
                  <div class="swipe-stamp right">SONRAKİ</div>
                  <div class="swipe-stamp left pass-orange">SONRAKİ</div>
                  <div class="hero-card-question" style="margin-top:auto;">${App.UI.escapeHtml(q)}</div>
                  <div class="swipe-hint-row">
                    <span>← Kaydır</span>
                    <span>Kaydır →</span>
                  </div>
                </div>
              </div>
              <button class="btn btn-warning btn-lg btn-block" id="wa-next">Sıradaki Soru</button>`}
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        deck = App.UI.shuffle(App.Store.getPack('wrongAnswers', selectedPackId)?.items || []);
        idx = 0;
        render();
        startTimer();
      });
      root.querySelector('#wa-toggle').addEventListener('click', () => {
        timerEnabled = !timerEnabled;
        App.Audio.tap();
        if (!timerEnabled) stopTimer();
        render();
        if (timerEnabled) startTimer();
      });
      if (q) {
        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#wa-card'), {
          leftColorRgb: '249, 115, 22',
          onSwipe() {
            App.UI.markSeen(deckKey, q, deck.length);
            idx++;
            App.Audio.tap();
            timeLeft = 5;
            render();
            startTimer();
          }
        });
        root.querySelector('#wa-next').addEventListener('click', () => swipeCtrl.trigger('right'));
      }
    }

    render();
    if (deck.length) startTimer();
  }

  // =========================================================================
  // 12. BEN HİÇ YAPMADIM (NEVER HAVE I EVER — SWIPEABLE DECK)
  // =========================================================================
  function launchNeverHaveIEver(root) {
    let selectedPackId = (App.Store.getPacks('neverHaveIEver')[0] || {}).id;
    let deckKey = 'neverHaveIEver:' + selectedPackId;
    let deck = App.UI.smartShuffle(deckKey, App.Store.getPack('neverHaveIEver', selectedPackId)?.items || []);
    let idx = 0;

    function render() {
      const q = deck[idx % Math.max(1, deck.length)];
      root.innerHTML = `
        <div class="play-stage">
          <div class="panel" style="margin-bottom:0;">
            ${renderPackSelector('neverHaveIEver', selectedPackId)}
          </div>
          ${!q
            ? `<div class="alert alert-warn">Seçili paket boş!</div>`
            : `<div class="deck-stage">
                 <div class="deck-ghost g2"></div>
                 <div class="deck-ghost g1"></div>
                 <div class="swipe-card" id="nh-card" style="background:linear-gradient(155deg,#083344 0%,#161429 100%);border-color:rgba(6,182,212,0.4);">
                   <div class="swipe-stamp right">SONRAKİ</div>
                   <div class="swipe-stamp left pass-orange">SONRAKİ</div>
                   <span class="badge" style="margin-bottom:14px;">Yapanlar El Kaldırsın · ${(idx % deck.length) + 1}/${deck.length}</span>
                   <div class="hero-card-question">${App.UI.escapeHtml(q)}</div>
                   <div class="swipe-hint-row">
                     <span>← Kaydır</span>
                     <span>Kaydır →</span>
                   </div>
                 </div>
               </div>
               <div class="btn-row">
                 <button class="btn btn-secondary btn-lg" id="nh-shuffle">Karıştır</button>
                 <button class="btn btn-primary btn-lg" id="nh-next">Sıradaki Kart</button>
               </div>`}
        </div>
      `;
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        deck = App.UI.shuffle(App.Store.getPack('neverHaveIEver', selectedPackId)?.items || []);
        idx = 0;
        render();
      });
      if (q) {
        const swipeCtrl = App.UI.bindSwipeCard(root.querySelector('#nh-card'), {
          leftColorRgb: '6, 182, 212',
          onSwipe() {
            App.UI.markSeen(deckKey, q, deck.length);
            idx++;
            App.Audio.tap();
            render();
          }
        });
        root.querySelector('#nh-next').addEventListener('click', () => swipeCtrl.trigger('right'));
        root.querySelector('#nh-shuffle').addEventListener('click', () => {
          deck = App.UI.shuffle(deck);
          idx = 0;
          App.Audio.reveal();
          render();
        });
      }
    }

    render();
  }

  const handlers = {
    taboo: launchTaboo,
    headsUp: launchHeadsUp,
    charades: launchCharades,
    hotBomb: launchHotBomb,
    timerImpostor: launchTimerImpostor,
    truthOrDare: launchTruthOrDare,
    thisOrThat: launchThisOrThat,
    redGreenFlag: launchRedGreenFlag,
    whoIsSpy: launchWhoIsSpy,
    mostLikelyTo: launchMostLikelyTo,
    draft20: launchDraft20,
    wrongAnswers: launchWrongAnswers,
    neverHaveIEver: launchNeverHaveIEver
  };

  App.Games = {
    launch(gameId, root) {
      const fn = handlers[gameId];
      if (fn) fn(root);
    },
    register(gameId, fn) {
      handlers[gameId] = fn;
    },
    helpers: {
      renderPackSelector,
      renderTeamSelector,
      bindTeamSelector,
      checkPackItems,
      bindHoldToReveal
    }
  };
})();
