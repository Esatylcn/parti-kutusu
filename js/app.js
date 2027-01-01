(function () {
  const App = window.PartiApp;

  let currentTab = 'lobby';
  let activeCategory = 'all';
  let activeGameId = null;
  let activeCleanup = null;
  let wakeLockSentinel = null;
  let marathonState = null; // { queue: [gameId], index: 0 }

  async function requestWakeLock() {
    const s = App.Store.getSettings();
    if (s.wakeLock === false) return;
    if (!('wakeLock' in navigator) || wakeLockSentinel) return;
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
      });
    } catch (_) {}
  }

  function releaseWakeLock() {
    if (wakeLockSentinel) {
      wakeLockSentinel.release().catch(() => {});
      wakeLockSentinel = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && activeGameId) {
      requestWakeLock();
    }
  });

  const AVATAR_PALETTE = [
    '#7c5cff', '#ff3b5c', '#10b981', '#f97316',
    '#0ea5e9', '#ec4899', '#eab308', '#14b8a6'
  ];

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getAvatarColor(name) {
    let hash = 0;
    const s = String(name || 'P');
    for (let i = 0; i < s.length; i++) {
      hash = (hash * 31 + s.charCodeAt(i)) % AVATAR_PALETTE.length;
    }
    return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
  }

  function getInitials(name) {
    const parts = String(name || '?').trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toLocaleUpperCase('tr-TR');
    }
    return parts[0].slice(0, 2).toLocaleUpperCase('tr-TR');
  }

  function renderAvatar(name, large) {
    const bg = getAvatarColor(name);
    return `<span class="avatar-chip ${large ? 'lg' : ''}" style="background:${bg};">${escapeHtml(getInitials(name))}</span>`;
  }

  function itemSignature(item) {
    if (typeof item === 'string') return item;
    if (item && typeof item === 'object') {
      return String(item.word || item.text || item.theme || item.a || item.left || JSON.stringify(item));
    }
    return String(item);
  }

  function smartShuffle(deckKey, items) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const seenSet = new Set(App.Store.getSeenKeys(deckKey));
    const unseen = [];
    const seen = [];
    items.forEach((it) => {
      if (seenSet.has(itemSignature(it))) seen.push(it);
      else unseen.push(it);
    });
    if (unseen.length === 0) {
      return shuffle(items);
    }
    return [...shuffle(unseen), ...shuffle(seen)];
  }

  function markSeen(deckKey, item, totalCount) {
    if (!deckKey || item == null) return;
    App.Store.markSeenKey(deckKey, itemSignature(item), totalCount);
  }

  // ---- MICRO-CELEBRATION PARTICLE BURST ----
  function burstFX(colors, originX, originY) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = $('fx-layer');
    if (!layer) return;
    const palette = Array.isArray(colors) && colors.length ? colors : ['#22c55e', '#fbbf24', '#7c5cff', '#38bdf8'];
    const cx = originX != null ? originX : window.innerWidth / 2;
    const cy = originY != null ? originY : window.innerHeight * 0.42;

    for (let i = 0; i < 18; i++) {
      const p = document.createElement('span');
      p.className = 'fx-particle';
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
      const dist = 65 + Math.random() * 95;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 20;
      const rot = Math.round((Math.random() - 0.5) * 420);
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.background = palette[i % palette.length];
      p.style.setProperty('--tx', tx.toFixed(1) + 'px');
      p.style.setProperty('--ty', ty.toFixed(1) + 'px');
      p.style.setProperty('--rot', rot + 'deg');
      layer.appendChild(p);
      setTimeout(() => p.remove(), 760);
    }
  }

  // ---- REUSABLE PHYSICS SWIPE CARD CONTROLLER ----
  // Works seamlessly with both mobile touch & desktop mouse pointer events
  function bindSwipeCard(cardEl, opts) {
    if (!cardEl) return { trigger: () => {} };
    const options = opts || {};
    const allowUp = Boolean(options.allowUp);
    const thresholdX = options.thresholdX || 88;
    const thresholdY = options.thresholdY || 82;
    const stampRight = cardEl.querySelector('.swipe-stamp.right');
    const stampLeft = cardEl.querySelector('.swipe-stamp.left');
    const stampUp = cardEl.querySelector('.swipe-stamp.up');
    const deck = cardEl.parentElement;
    const g1 = deck ? deck.querySelector('.deck-ghost.g1') : null;
    const g2 = deck ? deck.querySelector('.deck-ghost.g2') : null;

    let dragging = false;
    let locked = false;
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let startTime = 0;

    function updateVisuals(x, y) {
      const rot = x * 0.065;
      cardEl.style.transform = `translate3d(${x}px, ${y * 0.35}px, 0) rotate(${rot}deg)`;

      const ratioX = Math.min(1, Math.abs(x) / thresholdX);
      const ratioY = allowUp ? Math.min(1, Math.max(0, -y) / thresholdY) : 0;
      const progress = Math.max(ratioX, ratioY);

      if (g1) {
        g1.style.transform = `translateY(${12 - progress * 10}px) scale(${0.94 + progress * 0.05})`;
        g1.style.opacity = String(0.65 + progress * 0.3);
      }
      if (g2) {
        g2.style.transform = `translateY(${22 - progress * 10}px) scale(${0.88 + progress * 0.06})`;
      }

      if (stampRight) {
        const op = x > 14 ? Math.min(1, (x - 14) / (thresholdX * 0.85)) : 0;
        stampRight.style.opacity = String(op);
      }
      if (stampLeft) {
        const op = x < -14 ? Math.min(1, (-x - 14) / (thresholdX * 0.85)) : 0;
        stampLeft.style.opacity = String(op);
      }
      if (stampUp && allowUp) {
        const op = y < -20 && Math.abs(x) < 60 ? Math.min(1, (-y - 20) / (thresholdY * 0.85)) : 0;
        stampUp.style.opacity = String(op);
      }

      if (x > 24) {
        cardEl.style.borderColor = `rgba(34, 197, 94, ${0.25 + ratioX * 0.7})`;
        cardEl.style.boxShadow = `0 22px 48px rgba(22, 163, 74, ${0.18 + ratioX * 0.28})`;
      } else if (x < -24) {
        const rgb = options.leftColorRgb || '255, 59, 92';
        cardEl.style.borderColor = `rgba(${rgb}, ${0.25 + ratioX * 0.7})`;
        cardEl.style.boxShadow = `0 22px 48px rgba(${rgb}, ${0.18 + ratioX * 0.28})`;
      } else if (allowUp && y < -28) {
        cardEl.style.borderColor = `rgba(251, 191, 36, ${0.25 + ratioY * 0.7})`;
        cardEl.style.boxShadow = `0 22px 48px rgba(251, 191, 36, ${0.15 + ratioY * 0.25})`;
      } else {
        cardEl.style.borderColor = '';
        cardEl.style.boxShadow = '';
      }
    }

    function resetCard() {
      cardEl.classList.add('animating');
      cardEl.style.transform = '';
      cardEl.style.borderColor = '';
      cardEl.style.boxShadow = '';
      if (stampRight) stampRight.style.opacity = '0';
      if (stampLeft) stampLeft.style.opacity = '0';
      if (stampUp) stampUp.style.opacity = '0';
      if (g1) { g1.style.transform = ''; g1.style.opacity = ''; }
      if (g2) { g2.style.transform = ''; }
      setTimeout(() => cardEl.classList.remove('animating'), 330);
    }

    function completeSwipe(dir) {
      if (locked) return;
      locked = true;
      cardEl.classList.add('animating');
      if (dir === 'right') {
        if (stampRight) stampRight.style.opacity = '1';
        cardEl.style.borderColor = 'rgba(34, 197, 94, 0.9)';
        cardEl.classList.add('fly-right');
      } else if (dir === 'left') {
        if (stampLeft) stampLeft.style.opacity = '1';
        cardEl.style.borderColor = `rgba(${options.leftColorRgb || '255, 59, 92'}, 0.9)`;
        cardEl.classList.add('fly-left');
      } else if (dir === 'up') {
        if (stampUp) stampUp.style.opacity = '1';
        cardEl.style.borderColor = 'rgba(251, 191, 36, 0.9)';
        cardEl.classList.add('fly-up');
      }
      if (g1) {
        g1.style.transform = 'translateY(0) scale(1)';
        g1.style.opacity = '1';
      }
      setTimeout(() => {
        if (typeof options.onSwipe === 'function') {
          options.onSwipe(dir);
        }
      }, 240);
    }

    cardEl.addEventListener('pointerdown', (e) => {
      if (locked || e.button > 0) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      dy = 0;
      startTime = performance.now();
      cardEl.classList.remove('animating');
      try { cardEl.setPointerCapture(e.pointerId); } catch (_) {}
    });

    cardEl.addEventListener('pointermove', (e) => {
      if (!dragging || locked) return;
      dx = e.clientX - startX;
      dy = e.clientY - startY;
      updateVisuals(dx, dy);
    });

    const onEnd = () => {
      if (!dragging || locked) return;
      dragging = false;
      const dt = Math.max(1, performance.now() - startTime);
      const vx = Math.abs(dx) / dt;
      const vy = Math.abs(dy) / dt;

      if (dx > thresholdX || (dx > 45 && vx > 0.45)) {
        completeSwipe('right');
      } else if (dx < -thresholdX || (dx < -45 && vx > 0.45)) {
        completeSwipe('left');
      } else if (allowUp && (dy < -thresholdY || (dy < -48 && vy > 0.45)) && Math.abs(dx) < 70) {
        completeSwipe('up');
      } else {
        resetCard();
      }
    };

    cardEl.addEventListener('pointerup', onEnd);
    cardEl.addEventListener('pointercancel', onEnd);

    return {
      trigger: completeSwipe
    };
  }

  // ---- CIRCULAR SVG TIMER RING HELPER ----
  function renderTimerRing(timeLeft, totalTime) {
    const r = 24;
    const circ = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(1, timeLeft / Math.max(1, totalTime)));
    const offset = circ * (1 - pct);
    const cls = timeLeft <= 5 ? 'urgent' : timeLeft <= Math.ceil(totalTime * 0.28) ? 'warn' : '';
    return `
      <div class="ring-wrap">
        <svg class="ring-svg" viewBox="0 0 58 58">
          <circle class="ring-bg" cx="29" cy="29" r="${r}"/>
          <circle class="ring-progress ${cls}" cx="29" cy="29" r="${r}"
            stroke-dasharray="${circ.toFixed(1)}"
            stroke-dashoffset="${offset.toFixed(1)}"/>
        </svg>
        <span class="ring-label ${timeLeft <= 5 ? 'urgent' : ''}">${timeLeft}</span>
      </div>
    `;
  }

  function updateTimerRing(slot, timeLeft, totalTime) {
    if (!slot) return;
    const circle = slot.querySelector('.ring-progress');
    const label = slot.querySelector('.ring-label');
    if (!circle || !label) {
      slot.innerHTML = renderTimerRing(timeLeft, totalTime);
      return;
    }
    const r = 24;
    const circ = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(1, timeLeft / Math.max(1, totalTime)));
    circle.setAttribute('stroke-dashoffset', (circ * (1 - pct)).toFixed(1));
    circle.classList.toggle('urgent', timeLeft <= 5);
    circle.classList.toggle('warn', timeLeft > 5 && timeLeft <= Math.ceil(totalTime * 0.28));
    label.textContent = String(Math.max(0, timeLeft));
    label.classList.toggle('urgent', timeLeft <= 5);
  }

  function toast(message, type) {
    const container = $('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type ? 'toast-' + type : '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function openModal(title, html, onMount) {
    $('modal-title').textContent = title;
    const body = $('modal-body');
    body.innerHTML = html;
    $('modal-backdrop').classList.remove('hidden');
    if (typeof onMount === 'function') {
      onMount(body);
    }
  }

  function closeModal() {
    $('modal-backdrop').classList.add('hidden');
    $('modal-body').innerHTML = '';
  }

  function setCleanup(fn) {
    activeCleanup = typeof fn === 'function' ? fn : null;
  }

  function runCleanup() {
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (_) {}
      activeCleanup = null;
    }
    const overlay = $('fullscreen-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
    }
  }

  function setHeader(title, subtitle, showBack, customAccent) {
    $('header-title').textContent = title;
    const subEl = $('header-subtitle');
    if (showBack) {
      subEl.textContent = subtitle || '';
    } else {
      subEl.innerHTML = `<span class="offline-dot"></span>${escapeHtml(subtitle || '')}`;
    }
    $('btn-back').classList.toggle('hidden', !showBack);
    $('btn-game-help').classList.toggle('hidden', !showBack);
    $('header-brand-mark').classList.toggle('hidden', Boolean(showBack));
    $('bottom-nav-wrap').classList.toggle('hidden', Boolean(showBack));
    $('main-content').classList.toggle('in-game', Boolean(showBack));
    if (customAccent) {
      $('top-bar').style.borderBottomColor = customAccent + '44';
    } else {
      $('top-bar').style.borderBottomColor = '';
    }
  }

  function updateNavHighlight() {
    document.querySelectorAll('#bottom-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === currentTab);
    });
  }

  function renderHowToHtml(game) {
    const steps = Array.isArray(game.howToSteps) && game.howToSteps.length
      ? game.howToSteps
      : [game.rules];
    return `
      <ol class="howto-steps">
        ${steps.map((st, idx) => `<li><span class="howto-num">${idx + 1}</span><span>${escapeHtml(st)}</span></li>`).join('')}
      </ol>
      ${game.tip ? `<div class="howto-tip"><strong>İpucu:</strong> ${escapeHtml(game.tip)}</div>` : ''}
    `;
  }

  function openGameGuideModal(game, showPlayBtn) {
    if (!game) return;
    openModal(`${game.title} — Nasıl Oynanır?`, `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
        <img src="./images/covers/${game.id}.webp" alt="${escapeHtml(game.title)}" width="54" height="54" decoding="async" style="width:54px;height:54px;border-radius:14px;object-fit:cover;border:1px solid rgba(255,255,255,0.2);flex-shrink:0;">
        <div>
          <div style="font-weight:900;font-size:1.05rem;">${escapeHtml(game.title)}</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);">${escapeHtml(game.playersLabel)} · ${escapeHtml(game.subtitle)}</div>
        </div>
      </div>
      ${renderHowToHtml(game)}
      ${showPlayBtn ? `<button class="btn btn-primary btn-block" id="rule-play-now" style="margin-top:16px;">Oyunu Aç</button>` : `<button class="btn btn-secondary btn-block" id="rule-close-ok" style="margin-top:16px;">Anladım</button>`}
    `, (body) => {
      const playBtn = body.querySelector('#rule-play-now');
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          App.Audio.tap();
          closeModal();
          openGame(game.id);
        });
      }
      const okBtn = body.querySelector('#rule-close-ok');
      if (okBtn) okBtn.addEventListener('click', closeModal);
    });
  }

  // ---- LOBBY VIEW (SOCIAL GAMEBOX SHELF) ----
  function renderLobby() {
    runCleanup();
    releaseWakeLock();
    document.body.classList.remove('theme-taboo');
    activeGameId = null;
    currentTab = 'lobby';
    setHeader('Parti Kutusu', '18 Oyun · Çevrimdışı Hazır', false);
    updateNavHighlight();

    const players = App.Store.getPlayers();
    const activeTeam = App.Store.getActiveTeam();
    const recentIds = App.Store.getRecentGames();
    const main = $('main-content');

    const visibleGames = activeCategory === 'all'
      ? App.GAMES
      : App.GAMES.filter((g) => g.category === activeCategory);

    const avatarHtml = players.slice(0, 4).map((p) => renderAvatar(p.name)).join('') +
      (players.length > 4 ? `<span class="avatar-chip" style="background:#272936;">+${players.length - 4}</span>` : '');

    const recentsHtml = recentIds.length ? `
      <div class="recents-wrap">
        <span class="section-label">Son Oynananlar</span>
        <div class="recents-row">
          ${recentIds.map((id) => {
            const g = App.GAMES.find((x) => x.id === id);
            if (!g) return '';
            return `
              <button class="recent-pill" data-game="${g.id}">
                <img class="recent-cover-thumb" src="./images/covers/${g.id}.webp" alt="" width="24" height="24" loading="lazy" decoding="async">
                <span>${escapeHtml(g.title)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const filtersHtml = `
      <div class="filter-bar" role="tablist">
        ${App.GAME_CATEGORIES.map((c) => `
          <button class="filter-pill ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}">
            ${escapeHtml(c.label)}
          </button>
        `).join('')}
      </div>
    `;

    const cardsHtml = visibleGames.map((g) => `
      <div class="game-card" role="button" tabindex="0" data-game="${g.id}" style="--card-border:${g.accent}88;--card-badge:${g.accent};">
        <img class="game-card-cover" src="./images/covers/${g.id}.webp" alt="${escapeHtml(g.title)}" width="400" height="400" loading="lazy" decoding="async">
        <div class="game-card-scrim" aria-hidden="true"></div>
        <div class="game-card-top">
          ${g.isNew ? '<span class="game-card-badge-new">YENİ</span>' : '<span></span>'}
          <button class="game-card-help" data-help="${g.id}" aria-label="${escapeHtml(g.title)} nasıl oynanır?" title="Nasıl Oynanır?">?</button>
        </div>
        <div class="game-card-body">
          <h2 class="game-card-title">${escapeHtml(g.title)}</h2>
          <div class="game-card-subline">${escapeHtml(g.playersLabel)} · ${escapeHtml(g.subtitle)}</div>
        </div>
      </div>
    `).join('');

    main.innerHTML = `
      <div class="view-enter">
        <div class="lobby-banner">
          <div style="display:flex;align-items:center;gap:11px;min-width:0;">
            <div class="avatar-stack">${avatarHtml || '<span class="avatar-chip" style="background:#272936;">0</span>'}</div>
            <div style="min-width:0;">
              <div style="font-size:0.86rem;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${players.length} Oyuncu Hazır
              </div>
              <div style="font-size:0.72rem;color:var(--text-secondary);display:flex;align-items:center;gap:5px;">
                <span class="team-dot" style="background:${activeTeam.color};width:7px;height:7px;"></span>
                Sıra: <strong style="color:var(--text-primary);">${escapeHtml(activeTeam.name)}</strong>
              </div>
            </div>
          </div>
          <button class="btn-capsule-edit" id="lobby-manage-players">
            ${App.Icons.edit}
            <span>Düzenle</span>
          </button>
        </div>

        <div class="tools-grid">
          <button class="tool-banner marathon" id="btn-marathon">
            <div class="tool-banner-art">${App.Icons.marathonArt}</div>
            <span class="tool-banner-pill">Turnuva</span>
            <div class="tool-banner-content">
              <div class="tool-banner-title">Parti Maratonu</div>
              <div class="tool-banner-sub">Karışık oyun zinciri</div>
            </div>
          </button>
          <button class="tool-banner wheel" id="btn-wheel">
            <div class="tool-banner-art">${App.Icons.wheelArt}</div>
            <span class="tool-banner-pill">Kura</span>
            <div class="tool-banner-content">
              <div class="tool-banner-title">Kim Başlasın?</div>
              <div class="tool-banner-sub">Şans çarkını çevir</div>
            </div>
          </button>
        </div>

        ${recentsHtml}
        ${filtersHtml}
        <div class="game-grid">${cardsHtml}</div>
      </div>
    `;

    $('lobby-manage-players').addEventListener('click', () => {
      App.Audio.tap();
      renderPlayersView();
    });
    $('btn-marathon').addEventListener('click', openMarathonModal);
    $('btn-wheel').addEventListener('click', openSpinWheelModal);

    main.querySelectorAll('[data-cat]').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCategory = pill.dataset.cat;
        App.Audio.tap();
        renderLobby();
      });
    });

    main.querySelectorAll('.game-card-help').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        App.Audio.tap();
        const game = App.GAMES.find((x) => x.id === btn.dataset.help);
        openGameGuideModal(game, true);
      });
    });

    main.querySelectorAll('[data-game]').forEach((card) => {
      card.addEventListener('click', () => {
        App.Audio.tap();
        openGame(card.dataset.game);
      });
    });
  }

  // ---- PLAYERS & TEAMS VIEW ----
  function renderPlayersView() {
    runCleanup();
    activeGameId = null;
    currentTab = 'players';
    setHeader('Oyuncular & Takımlar', 'Ortak liste tüm oyunlara aktarılır', false);
    updateNavHighlight();

    const players = App.Store.getPlayers();
    const teams = App.Store.getTeams();
    const activeIdx = App.Store.getState().activeTeamIndex;
    const main = $('main-content');

    const playersHtml = players.length
      ? players.map((p) => `
          <div class="list-item">
            <div style="display:flex;align-items:center;gap:11px;min-width:0;">
              ${renderAvatar(p.name, true)}
              <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.96rem;">${escapeHtml(p.name)}</strong>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm btn-ghost" data-edit-player="${p.id}">Düzenle</button>
              <button class="btn btn-sm btn-danger" data-del-player="${p.id}">Sil</button>
            </div>
          </div>
        `).join('')
      : `<div class="alert alert-warn">Henüz oyuncu eklenmedi. Ajan Kim?, Süre Ajanı ve Doğruluk/Cesaret modları için en az 3 oyuncu eklemen önerilir.</div>`;

    const teamsHtml = teams.map((t, idx) => `
      <div class="panel" style="margin-bottom:10px;border-color:${idx === activeIdx ? t.color : 'var(--border-subtle)'};">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
          <div style="display:flex;align-items:center;gap:8px;flex:1;">
            <span class="team-dot" style="background:${t.color};"></span>
            <input class="input" style="padding:9px 12px;" value="${escapeHtml(t.name)}" data-team-name="${t.id}" aria-label="Takım adı">
          </div>
          <span class="badge" style="font-size:0.86rem;">${t.score} puan</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${App.TEAM_COLORS.map((c) => `
              <button class="color-swatch ${t.color === c ? 'active' : ''}" style="background:${c};" data-team-color="${t.id}" data-color="${c}" aria-label="Renk seç"></button>
            `).join('')}
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm ${idx === activeIdx ? 'btn-success' : 'btn-secondary'}" data-active-team="${idx}">
              ${idx === activeIdx ? 'Aktif Sıra' : 'Aktif Yap'}
            </button>
            ${teams.length > 2 ? `<button class="btn btn-sm btn-danger" data-del-team="${t.id}">Sil</button>` : ''}
          </div>
        </div>
      </div>
    `).join('');

    main.innerHTML = `
      <div class="view-enter">
        <section class="panel">
          <div class="panel-title">
            <span>Ortak Oyuncu Listesi</span>
            <span class="badge">${players.length} kişi</span>
          </div>
          <form id="add-player-form" class="input-row" style="margin-bottom:12px;">
            <input id="new-player-input" class="input" type="text" placeholder="Oyuncu adı yaz..." maxlength="24" autocomplete="off">
            <button class="btn btn-primary" type="submit">Ekle</button>
          </form>
          <div class="list-stack">${playersHtml}</div>
        </section>

        <section class="panel">
          <div class="panel-title">
            <span>Takımlar (${teams.length}/4)</span>
            ${teams.length < 4 ? `<button class="btn btn-sm btn-primary" id="btn-add-team">+ Takım Ekle</button>` : ''}
          </div>
          <p style="margin:0 0 12px;font-size:0.82rem;color:var(--text-secondary);">Puanlı oyunlarda tur sonu skorları aktif seçili takıma otomatik işlenir.</p>
          ${teamsHtml}
        </section>
      </div>
    `;

    $('add-player-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('new-player-input');
      const val = input.value.trim();
      if (!val) {
        toast('Lütfen bir oyuncu adı yaz.', 'warn');
        return;
      }
      App.Store.addPlayer(val);
      App.Audio.correct();
      renderPlayersView();
    });

    main.querySelectorAll('[data-del-player]').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.Store.removePlayer(btn.dataset.delPlayer);
        App.Audio.tap();
        renderPlayersView();
      });
    });

    main.querySelectorAll('[data-edit-player]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = App.Store.getPlayers().find((x) => x.id === btn.dataset.editPlayer);
        if (!p) return;
        openModal('Oyuncu Adını Düzenle', `
          <form id="edit-p-form" class="list-stack">
            <input id="edit-p-input" class="input" value="${escapeHtml(p.name)}" maxlength="24" required>
            <button class="btn btn-primary btn-block" type="submit">Kaydet</button>
          </form>
        `, (body) => {
          body.querySelector('#edit-p-form').addEventListener('submit', (ev) => {
            ev.preventDefault();
            const nv = body.querySelector('#edit-p-input').value.trim();
            if (nv) {
              App.Store.updatePlayer(p.id, nv);
              closeModal();
              renderPlayersView();
            }
          });
        });
      });
    });

    const addTeamBtn = $('btn-add-team');
    if (addTeamBtn) {
      addTeamBtn.addEventListener('click', () => {
        App.Store.addTeam();
        App.Audio.tap();
        renderPlayersView();
      });
    }

    main.querySelectorAll('[data-team-name]').forEach((input) => {
      input.addEventListener('change', () => {
        App.Store.updateTeam(input.dataset.teamName, { name: input.value });
        toast('Takım adı güncellendi.', 'success');
      });
    });

    main.querySelectorAll('[data-team-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.Store.updateTeam(btn.dataset.teamColor, { color: btn.dataset.color });
        App.Audio.tap();
        renderPlayersView();
      });
    });

    main.querySelectorAll('[data-active-team]').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.Store.setActiveTeamIndex(Number(btn.dataset.activeTeam));
        App.Audio.tap();
        renderPlayersView();
      });
    });

    main.querySelectorAll('[data-del-team]').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.Store.removeTeam(btn.dataset.delTeam);
        App.Audio.tap();
        renderPlayersView();
      });
    });
  }

  // ---- SCOREBOARD MODAL ----
  function openScoreboardModal() {
    App.Audio.tap();
    const renderBody = () => {
      const teams = App.Store.getTeams();
      const activeIdx = App.Store.getState().activeTeamIndex;
      const leaderScore = Math.max(...teams.map((t) => t.score || 0));

      return `
        <div class="list-stack" style="margin-bottom:14px;">
          ${teams.map((t, idx) => `
            <div class="list-item" style="border-color:${idx === activeIdx ? t.color : 'var(--border-subtle)'};">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span class="team-dot" style="background:${t.color};width:16px;height:16px;"></span>
                <div style="min-width:0;">
                  <div style="font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${escapeHtml(t.name)}
                    ${leaderScore > 0 && t.score === leaderScore ? `<span class="badge" style="background:rgba(251,191,36,0.2);color:#fde68a;margin-left:5px;">Lider</span>` : ''}
                  </div>
                  <div style="font-size:0.75rem;color:var(--text-secondary);">
                    ${idx === activeIdx ? 'Aktif Sıra' : `<button style="color:#a78bfa;font-weight:800;padding:0;" data-sb-active="${idx}">Aktif Yap</button>`}
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <button class="btn btn-sm btn-secondary" data-sb-delta="${t.id}" data-val="-1">−</button>
                <strong style="min-width:34px;text-align:center;font-size:1.3rem;font-variant-numeric:tabular-nums;">${t.score}</strong>
                <button class="btn btn-sm btn-success" data-sb-delta="${t.id}" data-val="1">+</button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="btn-row">
          <button class="btn btn-secondary" id="sb-manage-teams">Takımları Düzenle</button>
          <button class="btn btn-danger" id="sb-reset-scores">Puanları Sıfırla</button>
        </div>
      `;
    };

    const mount = (body) => {
      body.innerHTML = renderBody();
      body.querySelectorAll('[data-sb-delta]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.Store.addScore(btn.dataset.sbDelta, Number(btn.dataset.val));
          App.Audio.tap();
          mount(body);
        });
      });
      body.querySelectorAll('[data-sb-active]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.Store.setActiveTeamIndex(Number(btn.dataset.sbActive));
          App.Audio.tap();
          mount(body);
          if (currentTab === 'lobby' && !activeGameId) renderLobby();
        });
      });
      body.querySelector('#sb-manage-teams').addEventListener('click', () => {
        closeModal();
        renderPlayersView();
      });
      body.querySelector('#sb-reset-scores').addEventListener('click', () => {
        App.Store.resetScores();
        App.Audio.pass();
        toast('Tüm takım puanları sıfırlandı.', 'info');
        mount(body);
      });
    };

    openModal('Skor Tablosu', '', mount);
  }

  // ---- SETTINGS TAB VIEW ----
  function renderSettingsView() {
    runCleanup();
    releaseWakeLock();
    activeGameId = null;
    currentTab = 'settings';
    setHeader('Ayarlar', 'Ses, titreşim ve çevrimdışı tercihler', false);
    updateNavHighlight();

    const main = $('main-content');
    const mount = () => {
      const s = App.Store.getSettings();
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
      main.innerHTML = `
        <div class="view-enter">
          <section class="panel">
            <div class="panel-title">Oyun Deneyimi</div>
            <div class="toggle-row">
              <div>
                <strong>Ses Efektleri</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">Web Audio API geri sayım, ding ve bomba sesi</div>
              </div>
              <button class="switch ${s.sound ? 'on' : ''}" id="tab-set-sound" aria-label="Ses efektleri"></button>
            </div>
            <div class="toggle-row">
              <div>
                <strong>Titreşim (Haptics)</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">Destekleyen cihazlarda dokunsal geri bildirim</div>
              </div>
              <button class="switch ${s.vibration ? 'on' : ''}" id="tab-set-vib" aria-label="Titreşim"></button>
            </div>
            <div class="toggle-row">
              <div>
                <strong>Ekranı Açık Tut (Wake Lock)</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">Oyun ortasında telefon ekranının kapanmasını engeller</div>
              </div>
              <button class="switch ${s.wakeLock !== false ? 'on' : ''}" id="tab-set-wake" aria-label="Ekranı açık tut"></button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-title">Uygulama & Veri</div>
            <div class="alert alert-info">
              ${isStandalone
                ? 'Uygulama tam ekran PWA modunda ve çevrimdışı kullanıma hazır.'
                : 'İpucu: Tarayıcı menüsünden "Ana Ekrana Ekle" diyerek tam ekran ve internetsiz uygulama gibi kullanabilirsin.'}
            </div>
            <div class="list-stack">
              <button class="btn btn-secondary btn-block" id="tab-set-test">Ses & Titreşimi Test Et</button>
              <button class="btn btn-secondary btn-block" id="tab-set-seen">Görülen Kart Hafızasını Sıfırla</button>
              <button class="btn btn-danger btn-block" id="tab-set-reset">Tüm Verileri Sıfırla</button>
            </div>
          </section>
        </div>
      `;

      main.querySelector('#tab-set-sound').addEventListener('click', () => {
        App.Store.updateSettings({ sound: !s.sound });
        mount();
        if (!s.sound) App.Audio.correct();
      });
      main.querySelector('#tab-set-vib').addEventListener('click', () => {
        App.Store.updateSettings({ vibration: !s.vibration });
        mount();
        if (!s.vibration) App.Audio.vibrate(40);
      });
      main.querySelector('#tab-set-wake').addEventListener('click', () => {
        const nextVal = s.wakeLock === false;
        App.Store.updateSettings({ wakeLock: nextVal });
        if (!nextVal) releaseWakeLock();
        mount();
      });
      main.querySelector('#tab-set-test').addEventListener('click', () => {
        App.Audio.correct();
        burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
        toast('Ses ve titreşim test edildi!', 'success');
      });
      main.querySelector('#tab-set-seen').addEventListener('click', () => {
        App.Store.resetSeenDecks();
        App.Audio.tap();
        toast('Tüm desteler sıfırlandı, kartlar baştan karılacak!', 'info');
      });
      main.querySelector('#tab-set-reset').addEventListener('click', () => {
        if (confirm('Tüm oyuncular, skorlar ve özel paketler silinip başlangıç ayarlarına dönülsün mü?')) {
          App.Store.resetAll();
          toast('Uygulama sıfırlandı.', 'warn');
          renderLobby();
        }
      });
    };

    mount();
  }

  // ---- SETTINGS MODAL ----
  function openSettingsModal() {
    App.Audio.tap();
    const mount = (body) => {
      const s = App.Store.getSettings();
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
      body.innerHTML = `
        <div class="toggle-row">
          <div>
            <strong>Ses Efektleri</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">Web Audio API geri sayım, ding ve bomba sesi</div>
          </div>
          <button class="switch ${s.sound ? 'on' : ''}" id="set-sound" aria-label="Ses efektleri"></button>
        </div>
        <div class="toggle-row">
          <div>
            <strong>Titreşim (Haptics)</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">Destekleyen cihazlarda dokunsal geri bildirim</div>
          </div>
          <button class="switch ${s.vibration ? 'on' : ''}" id="set-vib" aria-label="Titreşim"></button>
        </div>
        <div class="toggle-row">
          <div>
            <strong>Ekranı Açık Tut (Wake Lock)</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">Oyun ortasında telefon ekranının kapanmasını engeller</div>
          </div>
          <button class="switch ${s.wakeLock !== false ? 'on' : ''}" id="set-wake" aria-label="Ekranı açık tut"></button>
        </div>

        <div class="alert alert-info" style="margin-top:14px;">
          ${isStandalone
            ? 'Uygulama tam ekran PWA modunda ve çevrimdışı kullanıma hazır.'
            : 'İpucu: Tarayıcı menüsünden "Ana Ekrana Ekle" diyerek tam ekran ve internetsiz uygulama gibi kullanabilirsin.'}
        </div>

        <div class="list-stack" style="margin-top:12px;">
          <button class="btn btn-secondary btn-block" id="set-test-audio">Ses & Titreşimi Test Et</button>
          <button class="btn btn-secondary btn-block" id="set-reset-seen">Görülen Kart Hafızasını Sıfırla</button>
          <button class="btn btn-danger btn-block" id="set-reset-all">Tüm Verileri Sıfırla</button>
        </div>
      `;

      body.querySelector('#set-sound').addEventListener('click', () => {
        App.Store.updateSettings({ sound: !s.sound });
        mount(body);
        if (!s.sound) App.Audio.correct();
      });
      body.querySelector('#set-vib').addEventListener('click', () => {
        App.Store.updateSettings({ vibration: !s.vibration });
        mount(body);
        if (!s.vibration) App.Audio.vibrate(40);
      });
      body.querySelector('#set-wake').addEventListener('click', () => {
        const nextVal = s.wakeLock === false;
        App.Store.updateSettings({ wakeLock: nextVal });
        if (!nextVal) releaseWakeLock();
        else if (activeGameId) requestWakeLock();
        mount(body);
      });
      body.querySelector('#set-test-audio').addEventListener('click', () => {
        App.Audio.correct();
        burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
        toast('Ses ve titreşim test edildi!', 'success');
      });
      body.querySelector('#set-reset-seen').addEventListener('click', () => {
        App.Store.resetSeenDecks();
        App.Audio.tap();
        toast('Görülen kart hafızası temizlendi!', 'info');
      });
      body.querySelector('#set-reset-all').addEventListener('click', () => {
        if (confirm('Tüm oyuncular, skorlar ve özel paketler silinip başlangıç ayarlarına dönülsün mü?')) {
          App.Store.resetAll();
          closeModal();
          toast('Uygulama sıfırlandı.', 'warn');
          renderLobby();
        }
      });
    };

    openModal('Ayarlar', '', mount);
  }

  // ---- SPIN WHEEL ("KİM BAŞLASIN?") ----
  function openSpinWheelModal() {
    App.Audio.tap();
    let mode = 'players'; // players | teams
    let spinning = false;
    let currentAngle = 0;

    const mount = (body) => {
      const entries = mode === 'players'
        ? App.Store.getPlayers().map((p) => ({ label: p.name, color: getAvatarColor(p.name) }))
        : App.Store.getTeams().map((t) => ({ label: t.name, color: t.color }));

      body.innerHTML = `
        <div class="chip-group" style="justify-content:center;margin-bottom:12px;">
          <button class="chip ${mode === 'players' ? 'active' : ''}" id="wh-mode-p">Oyuncular (${App.Store.getPlayers().length})</button>
          <button class="chip ${mode === 'teams' ? 'active' : ''}" id="wh-mode-t">Takımlar (${App.Store.getTeams().length})</button>
        </div>
        ${entries.length < 2
          ? `<div class="alert alert-warn">Çarkı çevirmek için en az 2 kişi/takım olmalı.</div>`
          : `<div class="wheel-stage">
               <div class="wheel-pointer"></div>
               <canvas id="wh-canvas" class="wheel-canvas" width="560" height="560"></canvas>
             </div>
             <div id="wh-result" style="text-align:center;min-height:28px;font-weight:900;font-size:1.15rem;color:#fde047;margin-bottom:12px;"></div>
             <button class="btn btn-primary btn-lg btn-block" id="wh-spin">Çarkı Çevir!</button>`}
      `;

      body.querySelector('#wh-mode-p').addEventListener('click', () => {
        if (spinning) return;
        mode = 'players';
        App.Audio.tap();
        mount(body);
      });
      body.querySelector('#wh-mode-t').addEventListener('click', () => {
        if (spinning) return;
        mode = 'teams';
        App.Audio.tap();
        mount(body);
      });

      const canvas = body.querySelector('#wh-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      function drawWheel(angleRad) {
        const cx = 280;
        const cy = 280;
        const r = 272;
        const slice = (Math.PI * 2) / entries.length;
        ctx.clearRect(0, 0, 560, 560);

        entries.forEach((e, i) => {
          const start = angleRad + i * slice;
          const end = start + slice;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r, start, end);
          ctx.closePath();
          ctx.fillStyle = e.color;
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = '#09090d';
          ctx.stroke();

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(start + slice / 2);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          const shortLbl = e.label.length > 13 ? e.label.slice(0, 12) + '…' : e.label;
          ctx.fillText(shortLbl, r - 24, 0);
          ctx.restore();
        });

        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fillStyle = '#13141c';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
      }

      drawWheel(currentAngle);

      const spinBtn = body.querySelector('#wh-spin');
      spinBtn.addEventListener('click', () => {
        if (spinning) return;
        spinning = true;
        spinBtn.disabled = true;
        const resEl = body.querySelector('#wh-result');
        resEl.textContent = 'Dönüyor...';

        const startAngle = currentAngle;
        const extraSpins = Math.PI * 2 * (5 + Math.random() * 4);
        const totalDelta = extraSpins + Math.random() * Math.PI * 2;
        const durationMs = 3400;
        const t0 = performance.now();
        let lastSliceIdx = -1;
        const slice = (Math.PI * 2) / entries.length;

        function frame(now) {
          const p = Math.min(1, (now - t0) / durationMs);
          const ease = 1 - Math.pow(1 - p, 3.2);
          currentAngle = startAngle + totalDelta * ease;
          drawWheel(currentAngle);

          // Top pointer is at -Math.PI / 2
          const pointerAngle = (((-Math.PI / 2 - currentAngle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const sliceIdx = Math.floor(pointerAngle / slice) % entries.length;
          if (sliceIdx !== lastSliceIdx) {
            lastSliceIdx = sliceIdx;
            if (p < 0.98) App.Audio.tap();
          }

          if (p < 1) {
            requestAnimationFrame(frame);
          } else {
            spinning = false;
            spinBtn.disabled = false;
            const winner = entries[sliceIdx];
            resEl.textContent = `Seçilen: ${winner.label}!`;
            App.Audio.correct();
            burstFX([winner.color, '#fbbf24', '#ffffff']);
          }
        }

        requestAnimationFrame(frame);
      });
    };

    openModal('Kim Başlasın? — Şans Çarkı', '', mount);
  }

  // ---- PARTY MARATHON ("NE OYNASAK?") ----
  function openMarathonModal() {
    App.Audio.tap();
    let rounds = 5;
    let resetScores = true;

    const mount = (body) => {
      body.innerHTML = `
        <p style="margin:0 0 14px;font-size:0.9rem;color:var(--text-secondary);">
          "Ne oynasak?" derdine son! Rastgele seçilen farklı oyunlardan oluşan kesintisiz bir parti turnuvası başlatır.
        </p>
        <div style="margin-bottom:14px;">
          <span class="section-label">Maraton Uzunluğu</span>
          <div class="chip-group">
            ${[3, 5, 7].map((r) => `<button class="chip ${rounds === r ? 'active' : ''}" data-mr="${r}">${r} Oyun</button>`).join('')}
          </div>
        </div>
        <div class="toggle-row" style="margin-bottom:14px;">
          <div>
            <strong>Başlamadan Skorları Sıfırla</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);">Temiz bir turnuva tablosu ile başla</div>
          </div>
          <button class="switch ${resetScores ? 'on' : ''}" id="mr-reset"></button>
        </div>
        <button class="btn btn-primary btn-lg btn-block" id="mr-go">Maratonu Başlat!</button>
      `;

      body.querySelectorAll('[data-mr]').forEach((b) => {
        b.addEventListener('click', () => {
          rounds = Number(b.dataset.mr);
          App.Audio.tap();
          mount(body);
        });
      });
      body.querySelector('#mr-reset').addEventListener('click', () => {
        resetScores = !resetScores;
        App.Audio.tap();
        mount(body);
      });
      body.querySelector('#mr-go').addEventListener('click', () => {
        if (resetScores) App.Store.resetScores();
        const scoredFirst = shuffle(App.GAMES.filter((g) => g.scored).map((g) => g.id));
        const others = shuffle(App.GAMES.filter((g) => !g.scored).map((g) => g.id));
        const queue = [...scoredFirst, ...others].slice(0, rounds);
        marathonState = { queue, index: 0 };
        closeModal();
        App.Audio.correct();
        openGame(queue[0], true);
      });
    };

    openModal('Parti Maratonu', '', mount);
  }

  function showMarathonFinale() {
    const teams = App.Store.getTeams().slice().sort((a, b) => b.score - a.score);
    const champ = teams[0];
    marathonState = null;
    renderLobby();
    App.Audio.correct();
    burstFX(['#fbbf24', '#22c55e', '#7c5cff', '#ff3b5c']);

    openModal('Maraton Şampiyonu!', `
      <div class="hero-card" style="min-height:150px;margin-bottom:14px;">
        <span class="badge" style="margin-bottom:8px;background:rgba(251,191,36,0.22);color:#fde68a;">Büyük Final</span>
        <div class="hero-card-question" style="color:#fde047;">${escapeHtml(champ ? champ.name : 'Tebrikler!')}</div>
        <div class="hero-card-sub">${champ ? `${champ.score} puanla maratonun lideri!` : ''}</div>
      </div>
      <div class="list-stack" style="margin-bottom:14px;">
        ${teams.map((t, i) => `
          <div class="list-item">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="badge">#${i + 1}</span>
              <span class="team-dot" style="background:${t.color};"></span>
              <strong>${escapeHtml(t.name)}</strong>
            </div>
            <strong>${t.score} puan</strong>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary btn-block" id="mr-done-ok">Lobiye Dön</button>
    `, (body) => {
      body.querySelector('#mr-done-ok').addEventListener('click', closeModal);
    });
  }

  // ---- OPEN GAME ----
  function openGame(gameId, fromMarathon) {
    const game = App.GAMES.find((g) => g.id === gameId);
    if (!game) return;
    if (!fromMarathon) marathonState = null;
    runCleanup();
    document.body.classList.toggle('theme-taboo', gameId === 'taboo');
    activeGameId = gameId;
    requestWakeLock();
    App.Store.recordRecentGame(gameId);
    setHeader(game.title, game.subtitle, true, game.accent);

    const main = $('main-content');
    main.innerHTML = '';

    let gameContainer = main;
    if (marathonState) {
      const mIdx = marathonState.index;
      const mTotal = marathonState.queue.length;
      const isLast = mIdx + 1 >= mTotal;
      const strip = document.createElement('div');
      strip.className = 'marathon-strip';
      strip.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;">
          Maraton <span style="color:#c4b5fd;">${mIdx + 1}/${mTotal}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-sm btn-primary" id="mr-next-game">${isLast ? 'Maratonu Bitir' : 'Sıradaki Oyun →'}</button>
        </div>
      `;
      main.appendChild(strip);
      strip.querySelector('#mr-next-game').addEventListener('click', () => {
        App.Audio.tap();
        if (isLast) {
          showMarathonFinale();
        } else {
          marathonState.index++;
          openGame(marathonState.queue[marathonState.index], true);
        }
      });
    }

    // Collapsible "Nasıl Oynanır?" guide right inside every game
    const howTo = document.createElement('details');
    howTo.className = 'howto-box';
    howTo.innerHTML = `
      <summary class="howto-summary">
        <span style="display:inline-flex;align-items:center;gap:8px;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="color:#a78bfa;flex-shrink:0;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          <span>Nasıl Oynanır? · ${escapeHtml(game.title)} Kuralları</span>
        </span>
        <svg class="howto-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </summary>
      <div class="howto-body">${renderHowToHtml(game)}</div>
    `;
    main.appendChild(howTo);

    gameContainer = document.createElement('div');
    main.appendChild(gameContainer);

    if (!marathonState) {
      const footer = document.createElement('div');
      footer.className = 'game-footer-actions';
      footer.innerHTML = `<button class="btn btn-secondary btn-sm" id="btn-random-other-game">Rastgele Başka Oyun Aç</button>`;
      main.appendChild(footer);
      footer.querySelector('#btn-random-other-game').addEventListener('click', () => {
        const others = App.GAMES.filter((g) => g.id !== gameId);
        const pick = others[Math.floor(Math.random() * others.length)];
        if (pick) {
          App.Audio.reveal();
          openGame(pick.id);
        }
      });
    }

    App.Games.launch(gameId, gameContainer);
  }

  App.UI = {
    $,
    escapeHtml,
    shuffle,
    smartShuffle,
    markSeen,
    renderAvatar,
    burstFX,
    bindSwipeCard,
    renderTimerRing,
    updateTimerRing,
    toast,
    openModal,
    closeModal,
    setCleanup,
    runCleanup,
    renderLobby,
    renderPlayersView,
    openGame,
    openScoreboardModal
  };

  function init() {
    // Tablet & mobilde basılı tutunca çıkan tarayıcı menüsünü (İncele/Kopyala) engelle
    document.addEventListener('contextmenu', (e) => {
      if (!e.target || !e.target.closest('input, textarea, select')) {
        e.preventDefault();
      }
    });

    $('btn-back').addEventListener('click', () => {
      App.Audio.tap();
      renderLobby();
    });

    $('btn-game-help').addEventListener('click', () => {
      if (!activeGameId) return;
      App.Audio.tap();
      const game = App.GAMES.find((x) => x.id === activeGameId);
      openGameGuideModal(game, false);
    });

    $('btn-scoreboard').addEventListener('click', openScoreboardModal);
    $('btn-settings').addEventListener('click', openSettingsModal);
    $('modal-close').addEventListener('click', closeModal);
    $('modal-backdrop').addEventListener('click', (e) => {
      if (e.target === $('modal-backdrop')) closeModal();
    });

    document.querySelectorAll('#bottom-nav .nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.Audio.tap();
        const tab = btn.dataset.tab;
        if (tab === 'lobby') renderLobby();
        else if (tab === 'players') renderPlayersView();
        else if (tab === 'settings') renderSettingsView();
        else if (tab === 'editor') {
          runCleanup();
          activeGameId = null;
          currentTab = 'editor';
          setHeader('Paketlerim & Editör', 'Özel deste ve soru yönetimi', false);
          updateNavHighlight();
          App.Editor.render($('main-content'));
        }
      });
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }

    renderLobby();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
