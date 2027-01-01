(function () {
  const App = window.PartiApp;
  const H = App.Games.helpers;

  // =========================================================================
  // 14. DALGA BOYU (WAVELENGTH — INTERACTIVE SEMI-CIRCLE DIAL)
  // =========================================================================
  function launchWavelength(root) {
    let selectedPackId = (App.Store.getPacks('wavelength')[0] || {}).id;
    let wlKey = 'wavelength:' + selectedPackId;
    let deck = App.UI.smartShuffle(wlKey, App.Store.getPack('wavelength', selectedPackId)?.items || []);
    let idx = 0;

    function polarToXY(cx, cy, r, degFromLeft) {
      // degFromLeft: 0 = left (180 deg), 90 = top (90 deg), 180 = right (0 deg)
      const rad = ((180 - degFromLeft) * Math.PI) / 180;
      return {
        x: cx + r * Math.cos(rad),
        y: cy - r * Math.sin(rad)
      };
    }

    function arcWedgePath(cx, cy, r, startDeg, endDeg) {
      const s = Math.max(0, Math.min(180, startDeg));
      const e = Math.max(0, Math.min(180, endDeg));
      if (e <= s) return '';
      const p1 = polarToXY(cx, cy, r, s);
      const p2 = polarToXY(cx, cy, r, e);
      const large = (e - s) > 180 ? 1 : 0;
      return `M ${cx} ${cy} L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} Z`;
    }

    function renderDialSvg(targetDeg, needleDeg, showTarget, showNeedle) {
      const cx = 160;
      const cy = 158;
      const r = 132;
      const tip = polarToXY(cx, cy, r - 6, needleDeg);

      return `
        <svg class="wl-dial-svg" id="wl-svg" viewBox="0 0 320 176">
          <defs>
            <linearGradient id="wlBg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1e3a8a"/>
              <stop offset="50%" stop-color="#1e1b4b"/>
              <stop offset="100%" stop-color="#831843"/>
            </linearGradient>
          </defs>
          <path d="${arcWedgePath(cx, cy, r, 0, 180)}" fill="url(#wlBg)" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
          ${showTarget ? `
            <path d="${arcWedgePath(cx, cy, r - 2, targetDeg - 22, targetDeg + 22)}" fill="#f97316" opacity="0.88"/>
            <path d="${arcWedgePath(cx, cy, r - 2, targetDeg - 13, targetDeg + 13)}" fill="#fbbf24" opacity="0.95"/>
            <path d="${arcWedgePath(cx, cy, r - 2, targetDeg - 5.5, targetDeg + 5.5)}" fill="#22c55e"/>
          ` : `
            <path d="${arcWedgePath(cx, cy, r - 2, 0, 180)}" fill="rgba(19,20,28,0.82)"/>
            <text x="160" y="106" text-anchor="middle" fill="#a1a1aa" font-size="13" font-weight="800">HEDEF GİZLİ</text>
          `}
          <path d="M 28 158 L 292 158" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
          ${showNeedle ? `
            <line id="wl-needle" x1="${cx}" y1="${cy}" x2="${tip.x.toFixed(1)}" y2="${tip.y.toFixed(1)}" stroke="#ff3b5c" stroke-width="6" stroke-linecap="round"/>
            <circle cx="${cx}" cy="${cy}" r="14" fill="#ff3b5c" stroke="#fff" stroke-width="3"/>
          ` : `
            <circle cx="${cx}" cy="${cy}" r="12" fill="#3f3f46" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
          `}
        </svg>
      `;
    }

    function renderSetup() {
      App.UI.runCleanup();
      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Dalga Boyu Ayarları</div>
          ${H.renderPackSelector('wavelength', selectedPackId)}
          ${H.renderTeamSelector()}
          <div class="alert alert-info">
            Medyum basılı tutup gizli hedef açısını görür ve tek bir ipucu verir. Takım kadranı çevirip hedefi tutturmaya çalışır (<strong>Yeşil: 4p · Sarı: 3p · Turuncu: 2p</strong>).
          </div>
          <button class="btn btn-primary btn-lg btn-block" id="wl-start">Turu Başlat</button>
        </div>
      `;
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        deck = App.UI.shuffle(App.Store.getPack('wavelength', selectedPackId)?.items || []);
        idx = 0;
      });
      H.bindTeamSelector(root, renderSetup);
      root.querySelector('#wl-start').addEventListener('click', () => {
        const items = H.checkPackItems('wavelength', selectedPackId);
        if (!items) return;
        if (!deck.length) deck = App.UI.shuffle(items);
        App.Audio.reveal();
        runRound();
      });
    }

    function runRound() {
      const card = deck[idx % deck.length];
      App.UI.markSeen(wlKey, card, deck.length);
      const targetDeg = 18 + Math.floor(Math.random() * 144); // 18..162
      let needleDeg = 90;
      let phase = 'psychic'; // psychic | guess | reveal

      function render() {
        const team = App.Store.getActiveTeam();
        const diff = Math.abs(needleDeg - targetDeg);
        const pts = diff <= 5.5 ? 4 : diff <= 13 ? 3 : diff <= 22 ? 2 : 0;

        root.innerHTML = `
          <div class="play-stage view-enter">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="badge"><span class="team-dot" style="background:${team.color};width:9px;height:9px;"></span> ${App.UI.escapeHtml(team.name)}</span>
              <span class="badge">${phase === 'psychic' ? '1. Medyum İpucu' : phase === 'guess' ? '2. Takım Tahmini' : '3. Sonuç'}</span>
            </div>

            <div class="wl-poles">
              <div class="wl-pole left">← ${App.UI.escapeHtml(card.left)}</div>
              <div class="wl-pole right">${App.UI.escapeHtml(card.right)} →</div>
            </div>

            <div class="panel" style="margin-bottom:0;text-align:center;">
              <div class="wl-dial-wrap" id="wl-dial-wrap">
                ${renderDialSvg(targetDeg, needleDeg, phase === 'reveal', phase !== 'psychic')}
              </div>

              ${phase === 'psychic' ? `
                <button class="btn btn-secondary btn-block" id="wl-peek" style="margin-top:8px;touch-action:none;">
                  Hedefi Görmek İçin Basılı Tut
                </button>
                <p style="margin:10px 0 0;font-size:0.82rem;color:var(--text-secondary);">Parmağını çekince hedef kapanır. İpucunu sesli söyle ve telefonu takımına ver!</p>
              ` : phase === 'guess' ? `
                <input type="range" min="4" max="176" value="${needleDeg}" class="wl-slider" id="wl-slider" aria-label="Kadran açısı">
                <p style="margin:8px 0 0;font-size:0.82rem;color:var(--text-secondary);">Kadranı sürükleyerek veya çubuğu kaydırarak ibreyi ayarla.</p>
              ` : `
                <div style="margin-top:6px;">
                  <div style="font-size:2.3rem;font-weight:950;color:${pts === 4 ? '#4ade80' : pts >= 2 ? '#fbbf24' : '#fb7185'};">
                    ${pts === 4 ? '+4 PUAN · TAM İSABET!' : pts === 3 ? '+3 PUAN · ÇOK YAKIN!' : pts === 2 ? '+2 PUAN · YAKIN!' : '0 PUAN · KAÇIRDINIZ'}
                  </div>
                  <div style="font-size:0.84rem;color:var(--text-secondary);margin-top:4px;">
                    Sapma: ${Math.round(diff)}° ${pts > 0 ? `· ${App.UI.escapeHtml(team.name)} skoruna eklendi` : ''}
                  </div>
                </div>
              `}
            </div>

            ${phase === 'psychic' ? `
              <div class="btn-row">
                <button class="btn btn-secondary" id="wl-skip-card">Kart Değiştir</button>
                <button class="btn btn-primary" id="wl-to-guess">Takım Tahmin Etsin</button>
              </div>
            ` : phase === 'guess' ? `
              <button class="btn btn-success btn-lg btn-block" id="wl-lock">Tahmini Kilitle & Aç</button>
            ` : `
              <div class="btn-row">
                <button class="btn btn-secondary" id="wl-same">Aynı Takımla</button>
                <button class="btn btn-primary" id="wl-next">Sonraki Takım</button>
              </div>
            `}
          </div>
        `;

        if (phase === 'psychic') {
          const peekBtn = root.querySelector('#wl-peek');
          const dialWrap = root.querySelector('#wl-dial-wrap');
          const show = (e) => {
            e.preventDefault();
            dialWrap.innerHTML = renderDialSvg(targetDeg, needleDeg, true, false);
            App.Audio.reveal();
          };
          const hide = () => {
            dialWrap.innerHTML = renderDialSvg(targetDeg, needleDeg, false, false);
          };
          peekBtn.addEventListener('pointerdown', show);
          peekBtn.addEventListener('pointerup', hide);
          peekBtn.addEventListener('pointerleave', hide);
          peekBtn.addEventListener('pointercancel', hide);

          root.querySelector('#wl-skip-card').addEventListener('click', () => {
            idx++;
            App.Audio.tap();
            runRound();
          });
          root.querySelector('#wl-to-guess').addEventListener('click', () => {
            phase = 'guess';
            App.Audio.tap();
            render();
          });
        } else if (phase === 'guess') {
          const slider = root.querySelector('#wl-slider');
          const svg = root.querySelector('#wl-svg');
          const updateNeedle = (deg) => {
            needleDeg = Math.max(4, Math.min(176, Math.round(deg)));
            slider.value = String(needleDeg);
            const tip = polarToXY(160, 158, 126, needleDeg);
            const line = root.querySelector('#wl-needle');
            if (line) {
              line.setAttribute('x2', tip.x.toFixed(1));
              line.setAttribute('y2', tip.y.toFixed(1));
            }
          };

          slider.addEventListener('input', (e) => updateNeedle(Number(e.target.value)));

          let dragging = false;
          const pointerToDeg = (e) => {
            const rect = svg.getBoundingClientRect();
            const px = ((e.clientX - rect.left) / rect.width) * 320;
            const py = ((e.clientY - rect.top) / rect.height) * 176;
            const dx = px - 160;
            const dy = Math.max(0, 158 - py);
            const rad = Math.atan2(dy, -dx);
            return (rad * 180) / Math.PI;
          };
          svg.addEventListener('pointerdown', (e) => {
            dragging = true;
            try { svg.setPointerCapture(e.pointerId); } catch (_) {}
            updateNeedle(pointerToDeg(e));
          });
          svg.addEventListener('pointermove', (e) => {
            if (dragging) updateNeedle(pointerToDeg(e));
          });
          const stopDrag = () => { dragging = false; };
          svg.addEventListener('pointerup', stopDrag);
          svg.addEventListener('pointercancel', stopDrag);

          root.querySelector('#wl-lock').addEventListener('click', () => {
            phase = 'reveal';
            const d = Math.abs(needleDeg - targetDeg);
            const earned = d <= 5.5 ? 4 : d <= 13 ? 3 : d <= 22 ? 2 : 0;
            if (earned > 0) {
              App.Store.addScore(team.id, earned);
              App.Audio.correct();
              App.UI.burstFX(['#22c55e', '#fbbf24', '#ec4899']);
            } else {
              App.Audio.error();
            }
            render();
          });
        } else {
          root.querySelector('#wl-same').addEventListener('click', () => {
            idx++;
            App.Audio.tap();
            runRound();
          });
          root.querySelector('#wl-next').addEventListener('click', () => {
            idx++;
            App.Store.rotateActiveTeam();
            App.Audio.tap();
            runRound();
          });
        }
      }

      render();
    }

    renderSetup();
  }

  // =========================================================================
  // 15. VAMPİR KÖYLÜ (MODERATÖRSÜZ PASS & PLAY)
  // =========================================================================
  function launchVampireVillage(root) {
    let useShared = App.Store.getPlayers().length >= 4;
    let manualCount = 6;
    let vampireCount = 1;
    let hasDoctor = true;
    let hasDetective = true;

    function renderSetup() {
      App.UI.runCleanup();
      const shared = App.Store.getPlayers();
      if (useShared && shared.length < 4) useShared = false;
      const total = useShared ? shared.length : manualCount;
      if (total < 6) vampireCount = 1;

      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Vampir Köylü Kurulumu</div>
          <div style="margin-bottom:12px;">
            <span class="section-label">Oyuncu Kaynağı</span>
            <div class="chip-group">
              <button class="chip ${useShared ? 'active' : ''}" id="vv-shared" ${shared.length < 4 ? 'disabled' : ''}>Ortak Liste (${shared.length})</button>
              <button class="chip ${!useShared ? 'active' : ''}" id="vv-manual">Sayıyla Oyna (4–12)</button>
            </div>
          </div>

          ${!useShared ? `
            <div style="margin-bottom:12px;">
              <span class="section-label">Oyuncu Sayısı: ${manualCount}</span>
              <div class="chip-group">
                ${[4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `<button class="chip ${manualCount === n ? 'active' : ''}" data-vvc="${n}">${n}</button>`).join('')}
              </div>
            </div>
          ` : `<div class="alert alert-info">Oyuncular: <strong>${shared.map((p) => App.UI.escapeHtml(p.name)).join(', ')}</strong></div>`}

          <div style="margin-bottom:12px;">
            <span class="section-label">Vampir Sayısı</span>
            <div class="chip-group">
              <button class="chip ${vampireCount === 1 ? 'active' : ''}" data-vvv="1">1 Vampir</button>
              <button class="chip ${vampireCount === 2 ? 'active' : ''}" data-vvv="2" ${total < 6 ? 'disabled' : ''}>2 Vampir (6+ kişi)</button>
            </div>
          </div>

          <div class="toggle-row">
            <div>
              <strong>Doktor Rolü</strong>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Her gece 1 kişiyi vampir saldırısından korur</div>
            </div>
            <button class="switch ${hasDoctor ? 'on' : ''}" id="vv-doc"></button>
          </div>
          <div class="toggle-row">
            <div>
              <strong>Dedektif Rolü</strong>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Her gece 1 kişinin Vampir olup olmadığını öğrenir</div>
            </div>
            <button class="switch ${hasDetective ? 'on' : ''}" id="vv-det"></button>
          </div>

          <button class="btn btn-danger btn-lg btn-block" style="margin-top:14px;" id="vv-start">Rolleri Dağıt & Geceyi Başlat</button>
        </div>
      `;

      root.querySelector('#vv-shared').addEventListener('click', () => { useShared = true; App.Audio.tap(); renderSetup(); });
      root.querySelector('#vv-manual').addEventListener('click', () => { useShared = false; App.Audio.tap(); renderSetup(); });
      root.querySelectorAll('[data-vvc]').forEach((b) => b.addEventListener('click', () => { manualCount = Number(b.dataset.vvc); App.Audio.tap(); renderSetup(); }));
      root.querySelectorAll('[data-vvv]').forEach((b) => b.addEventListener('click', () => { vampireCount = Number(b.dataset.vvv); App.Audio.tap(); renderSetup(); }));
      root.querySelector('#vv-doc').addEventListener('click', () => { hasDoctor = !hasDoctor; App.Audio.tap(); renderSetup(); });
      root.querySelector('#vv-det').addEventListener('click', () => { hasDetective = !hasDetective; App.Audio.tap(); renderSetup(); });

      root.querySelector('#vv-start').addEventListener('click', () => {
        const names = useShared
          ? shared.map((p) => p.name)
          : Array.from({ length: manualCount }, (_, i) => `Oyuncu ${i + 1}`);
        const roles = [];
        for (let i = 0; i < vampireCount; i++) roles.push('vampire');
        if (hasDoctor && roles.length < names.length) roles.push('doctor');
        if (hasDetective && roles.length < names.length) roles.push('detective');
        while (roles.length < names.length) roles.push('villager');
        const shuffledRoles = App.UI.shuffle(roles);

        const roster = names.map((name, i) => ({
          id: i,
          name,
          role: shuffledRoles[i],
          alive: true
        }));
        App.Audio.reveal();
        runRoleReveal(roster);
      });
    }

    function roleMeta(role) {
      if (role === 'vampire') return { title: 'VAMPİR', color: '#ff3b5c', desc: 'Gece bir kurban seç, gündüz köylü gibi davranıp kendini gizle!' };
      if (role === 'doctor') return { title: 'DOKTOR', color: '#22c55e', desc: 'Her gece seçtiğin 1 kişiyi vampir saldırısından kurtarırsın.' };
      if (role === 'detective') return { title: 'DEDEKTİF', color: '#38bdf8', desc: 'Her gece 1 oyuncuyu inceleyip Vampir mi Masum mu öğrenirsin.' };
      return { title: 'KÖYLÜ', color: '#a78bfa', desc: 'Gündüz tartışmalarında ipuçlarını topla ve vampirleri ortaya çıkar!' };
    }

    function checkWinner(roster) {
      const aliveVamps = roster.filter((p) => p.alive && p.role === 'vampire').length;
      const aliveGood = roster.filter((p) => p.alive && p.role !== 'vampire').length;
      if (aliveVamps === 0) return 'villagers';
      if (aliveVamps >= aliveGood) return 'vampires';
      return null;
    }

    function runRoleReveal(roster) {
      let idx = 0;
      function render() {
        const p = roster[idx];
        const meta = roleMeta(p.role);
        const allies = p.role === 'vampire'
          ? roster.filter((x) => x.role === 'vampire' && x.id !== p.id).map((x) => x.name)
          : [];
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="text-align:center;">
              <span class="badge">Gizli Rol Dağıtımı (${idx + 1}/${roster.length})</span>
              <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;">
                ${App.UI.renderAvatar(p.name, true)}
                <h2 style="margin:0;font-size:1.5rem;">${App.UI.escapeHtml(p.name)}</h2>
              </div>
              <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">Kimse bakmadan karta basılı tut!</p>
            </div>

            <div class="secret-card ${p.role === 'vampire' ? 'impostor' : ''}" id="vv-role-card">
              <div class="hold-hidden">
                <div class="hold-ring" style="margin:0 auto 14px;">${App.Icons.fingerprint}</div>
                <div style="font-size:1.15rem;font-weight:900;">Basılı Tutarak Rolünü Gör</div>
              </div>
              <div class="hold-revealed hidden">
                <div style="font-size:2rem;font-weight:950;color:${meta.color};">${meta.title}</div>
                <div class="hero-card-sub">${meta.desc}</div>
                ${allies.length ? `<div class="badge" style="margin-top:10px;background:rgba(255,59,92,0.25);color:#fecdd3;">Diğer Vampir: ${App.UI.escapeHtml(allies.join(', '))}</div>` : ''}
              </div>
            </div>

            <button class="btn btn-primary btn-lg btn-block" id="vv-r-next" disabled>
              ${idx + 1 < roster.length ? 'Sıradaki Oyuncuya Ver' : '1. Geceye Başla'}
            </button>
          </div>
        `;
        const nextBtn = root.querySelector('#vv-r-next');
        H.bindHoldToReveal(root.querySelector('#vv-role-card'), () => { nextBtn.disabled = false; });
        nextBtn.addEventListener('click', () => {
          App.Audio.tap();
          idx++;
          if (idx < roster.length) render();
          else runNight(roster, 1);
        });
      }
      render();
    }

    function runNight(roster, nightNum) {
      const living = roster.filter((p) => p.alive);
      let idx = 0;
      let vampireTarget = null;
      let doctorTarget = null;
      let unlocked = false;
      let detectiveResult = null;
      let acted = false;

      const flavors = App.Store.getPack('vampireVillage')?.items || ['Gece çöktü...'];
      const flavor = flavors[nightNum % flavors.length];

      function render() {
        const actor = living[idx];
        const meta = roleMeta(actor.role);

        if (!unlocked) {
          root.innerHTML = `
            <div class="play-stage view-enter">
              <div class="panel" style="text-align:center;">
                <span class="badge" style="background:rgba(124,92,255,0.22);color:#c4b5fd;">Gece ${nightNum} · (${idx + 1}/${living.length})</span>
                <p style="margin:8px 0 12px;font-size:0.84rem;color:var(--text-secondary);">${App.UI.escapeHtml(flavor)}</p>
                <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:8px;">
                  ${App.UI.renderAvatar(actor.name, true)}
                  <h2 style="margin:0;font-size:1.5rem;">${App.UI.escapeHtml(actor.name)}</h2>
                </div>
                <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">Telefonu sadece ${App.UI.escapeHtml(actor.name)} alsın!</p>
              </div>
              <button class="btn btn-primary btn-lg btn-block" id="vv-unlock">Gece Hamlemi Aç</button>
            </div>
          `;
          root.querySelector('#vv-unlock').addEventListener('click', () => {
            unlocked = true;
            acted = false;
            detectiveResult = null;
            App.Audio.reveal();
            render();
          });
          return;
        }

        const targets = living.filter((t) => {
          if (actor.role === 'vampire') return t.role !== 'vampire';
          if (actor.role === 'doctor') return true;
          return t.id !== actor.id;
        });

        const promptTitle =
          actor.role === 'vampire' ? 'Bu gece kime saldıracaksın?' :
          actor.role === 'doctor' ? 'Bu gece kimi koruyacaksın?' :
          actor.role === 'detective' ? 'Kimin rolünü araştıracaksın?' :
          'Şüphelendiğin bir kişiyi işaretle (Gizlilik turu)';

        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="margin-bottom:0;">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                <span class="badge" style="background:${meta.color}33;color:${meta.color};">${meta.title}</span>
                <span class="badge">${App.UI.escapeHtml(actor.name)}</span>
              </div>
              <h3 style="margin:0 0 12px;font-size:1.08rem;">${promptTitle}</h3>

              ${detectiveResult ? `
                <div class="alert ${detectiveResult.isVamp ? 'alert-danger' : 'alert-info'}">
                  <strong>${App.UI.escapeHtml(detectiveResult.name)}</strong> → ${detectiveResult.isVamp ? 'VAMPİR!' : 'MASUM KÖYLÜ!'}
                </div>
              ` : `
                <div class="list-stack">
                  ${targets.map((t) => `
                    <button class="list-item" data-night-target="${t.id}" ${acted ? 'disabled' : ''}>
                      <div style="display:flex;align-items:center;gap:10px;">
                        ${App.UI.renderAvatar(t.name)}
                        <strong>${App.UI.escapeHtml(t.name)}</strong>
                      </div>
                      <span class="badge">Seç</span>
                    </button>
                  `).join('')}
                </div>
              `}
            </div>
            ${acted ? `<button class="btn btn-primary btn-lg btn-block" id="vv-n-next">Gizle & Sıradakine Ver</button>` : ''}
          </div>
        `;

        root.querySelectorAll('[data-night-target]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const tid = Number(btn.dataset.nightTarget);
            const targetObj = roster.find((x) => x.id === tid);
            if (actor.role === 'vampire') vampireTarget = tid;
            else if (actor.role === 'doctor') doctorTarget = tid;
            else if (actor.role === 'detective' && targetObj) {
              detectiveResult = { name: targetObj.name, isVamp: targetObj.role === 'vampire' };
            }
            acted = true;
            App.Audio.tap();
            render();
          });
        });

        const nextBtn = root.querySelector('#vv-n-next');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            App.Audio.tap();
            idx++;
            unlocked = false;
            if (idx < living.length) render();
            else resolveMorning(roster, nightNum, vampireTarget, doctorTarget);
          });
        }
      }

      render();
    }

    function resolveMorning(roster, nightNum, vampireTarget, doctorTarget) {
      let report = 'Gece sakin geçti, kimse elenmedi!';
      let killed = null;
      if (vampireTarget !== null) {
        if (vampireTarget === doctorTarget) {
          const saved = roster.find((x) => x.id === vampireTarget);
          report = `Doktor harika bir hamleyle ${saved ? saved.name : 'bir oyuncuyu'} gece saldırısından kurtardı!`;
        } else {
          killed = roster.find((x) => x.id === vampireTarget);
          if (killed) {
            killed.alive = false;
            report = `Sabah köy meydanında kötü haber: ${killed.name} gece vampirler tarafından elendi!`;
          }
        }
      }

      const winner = checkWinner(roster);
      if (winner) {
        renderGameOver(roster, winner, report);
        return;
      }

      runDayVote(roster, nightNum, report);
    }

    function runDayVote(roster, nightNum, morningReport) {
      const living = roster.filter((p) => p.alive);
      root.innerHTML = `
        <div class="play-stage view-enter">
          <div class="panel" style="margin-bottom:0;">
            <span class="badge" style="margin-bottom:8px;background:rgba(251,191,36,0.18);color:#fde68a;">Gündüz ${nightNum} · Köy Meydanı</span>
            <div class="alert alert-warn" style="margin-bottom:12px;">${App.UI.escapeHtml(morningReport)}</div>
            <h3 style="margin:0 0 10px;font-size:1rem;">Tartışın ve şüphelendiğiniz kişiyi oylayın:</h3>
            <div class="list-stack" style="margin-bottom:12px;">
              ${living.map((p) => `
                <button class="list-item" data-day-vote="${p.id}">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${App.UI.renderAvatar(p.name)}
                    <strong>${App.UI.escapeHtml(p.name)}</strong>
                  </div>
                  <span class="badge" style="background:rgba(255,59,92,0.2);color:#fda4af;">Köyden At</span>
                </button>
              `).join('')}
            </div>
            <button class="btn btn-secondary btn-block" id="vv-day-skip">Kimseyi Atma · Geceye Geç</button>
          </div>
        </div>
      `;

      root.querySelectorAll('[data-day-vote]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = roster.find((x) => x.id === Number(btn.dataset.dayVote));
          if (!target) return;
          target.alive = false;
          App.Audio.reveal();
          const meta = roleMeta(target.role);
          App.UI.toast(`${target.name} elendi! Rolü: ${meta.title}`, target.role === 'vampire' ? 'success' : 'warn');
          const winner = checkWinner(roster);
          if (winner) renderGameOver(roster, winner, `${target.name} (${meta.title}) oylamayla elendi!`);
          else runNight(roster, nightNum + 1);
        });
      });

      root.querySelector('#vv-day-skip').addEventListener('click', () => {
        App.Audio.tap();
        runNight(roster, nightNum + 1);
      });
    }

    function renderGameOver(roster, winner, lastEvent) {
      App.Audio.correct();
      App.UI.burstFX(winner === 'villagers' ? ['#22c55e', '#38bdf8', '#fbbf24'] : ['#ff3b5c', '#9333ea', '#f97316']);
      root.innerHTML = `
        <div class="panel view-enter">
          <div class="hero-card" style="min-height:165px;margin-bottom:14px;">
            <span class="badge" style="margin-bottom:8px;">Oyun Bitti</span>
            <div class="hero-card-question" style="color:${winner === 'villagers' ? '#4ade80' : '#ff5470'};">
              ${winner === 'villagers' ? 'KÖYLÜLER KAZANDI!' : 'VAMPİRLER KAZANDI!'}
            </div>
            <div class="hero-card-sub">${App.UI.escapeHtml(lastEvent)}</div>
          </div>
          <div class="list-stack" style="margin-bottom:14px;">
            ${roster.map((p) => {
              const m = roleMeta(p.role);
              return `
                <div class="list-item">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${App.UI.renderAvatar(p.name)}
                    <strong>${App.UI.escapeHtml(p.name)}</strong>
                  </div>
                  <span class="badge" style="background:${m.color}33;color:${m.color};">${m.title} ${p.alive ? '' : '(Elendi)'}</span>
                </div>
              `;
            }).join('')}
          </div>
          <button class="btn btn-primary btn-lg btn-block" id="vv-again">Yeni Oyun Başlat</button>
        </div>
      `;
      root.querySelector('#vv-again').addEventListener('click', () => {
        App.Audio.tap();
        renderSetup();
      });
    }

    renderSetup();
  }

  // =========================================================================
  // 16. KÖR SIRALAMA (BLIND RANKING 1–5)
  // =========================================================================
  function launchBlindRanking(root) {
    let selectedPackId = (App.Store.getPacks('blindRanking')[0] || {}).id;
    let selectedThemeIdx = -1;

    function renderSetup() {
      App.UI.runCleanup();
      const themes = App.Store.getPack('blindRanking', selectedPackId)?.items || [];
      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Kör Sıralama (1–5)</div>
          ${H.renderPackSelector('blindRanking', selectedPackId)}
          <div style="margin-bottom:14px;">
            <label class="section-label" for="br-theme">Tema Seçimi (${themes.length} Tema)</label>
            <select id="br-theme" class="select">
              <option value="-1" ${selectedThemeIdx === -1 ? 'selected' : ''}>Rastgele Sürpriz Tema</option>
              ${themes.map((t, i) => `<option value="${i}" ${selectedThemeIdx === i ? 'selected' : ''}>${App.UI.escapeHtml(t.theme)}</option>`).join('')}
            </select>
          </div>
          <div class="alert alert-info">
            5 seçenek <strong>tek tek</strong> karşına çıkar. Sıradakinin ne geleceğini bilmeden her birini 1’den 5’e yerleştir!
          </div>
          <button class="btn btn-warning btn-lg btn-block" id="br-start">Sıralamaya Başla</button>
        </div>
      `;
      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        selectedThemeIdx = -1;
        renderSetup();
      });
      root.querySelector('#br-theme').addEventListener('change', (e) => {
        selectedThemeIdx = Number(e.target.value);
      });
      root.querySelector('#br-start').addEventListener('click', () => {
        const items = H.checkPackItems('blindRanking', selectedPackId);
        if (!items) return;
        const chosen = selectedThemeIdx >= 0 && items[selectedThemeIdx]
          ? items[selectedThemeIdx]
          : items[Math.floor(Math.random() * items.length)];
        const five = App.UI.shuffle(chosen.items || []).slice(0, 5);
        if (five.length < 5) {
          App.UI.toast('Bu temada en az 5 öğe olmalı!', 'warn');
          return;
        }
        App.Audio.reveal();
        runRanking(chosen, five);
      });
    }

    function runRanking(themeObj, fiveItems) {
      const slots = [null, null, null, null, null];
      let step = 0;

      function render() {
        const done = step >= 5;
        const current = fiveItems[step];

        root.innerHTML = `
          <div class="play-stage">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="badge" style="background:rgba(245,158,11,0.2);color:#fde68a;">${App.UI.escapeHtml(themeObj.theme)}</span>
              <span class="badge">${done ? 'Tamamlandı!' : `${step + 1} / 5`}</span>
            </div>

            ${!done ? `
              <div class="hero-card" style="min-height:140px;padding:20px;">
                <span class="section-label" style="margin-bottom:6px;">Bunu Kaçıncı Sıraya Koyarsın?</span>
                <div class="hero-card-word" style="font-size:clamp(1.6rem,7vw,2.4rem);">${App.UI.escapeHtml(current)}</div>
              </div>
            ` : `
              <div class="alert alert-info" style="text-align:center;margin-bottom:0;">
                İşte <strong>${App.UI.escapeHtml(themeObj.theme)}</strong> için nihai Top 5 listen! Şimdi arkadaşlarına savun!
              </div>
            `}

            <div class="rank-slots">
              ${slots.map((val, i) => `
                <button class="rank-slot ${val ? 'filled' : ''}" data-slot="${i}" ${val || done ? 'disabled' : ''}>
                  <span class="rank-num ${i === 0 ? 'r1' : i === 1 ? 'r2' : i === 2 ? 'r3' : ''}">${i + 1}</span>
                  <strong style="font-size:1rem;color:${val ? 'var(--text-primary)' : 'var(--text-muted)'};">
                    ${val ? App.UI.escapeHtml(val) : 'Buraya Yerleştir...'}
                  </strong>
                </button>
              `).join('')}
            </div>

            ${done ? `
              <div class="btn-row">
                <button class="btn btn-secondary" id="br-same">Aynı Tema (Yeni 5’li)</button>
                <button class="btn btn-primary" id="br-new">Yeni Tema</button>
              </div>
            ` : ''}
          </div>
        `;

        root.querySelectorAll('[data-slot]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const sIdx = Number(btn.dataset.slot);
            if (slots[sIdx] || step >= 5) return;
            slots[sIdx] = current;
            step++;
            if (step >= 5) {
              App.Audio.correct();
              App.UI.burstFX(['#fbbf24', '#f97316', '#22c55e']);
            } else {
              App.Audio.tap();
            }
            render();
          });
        });

        const sameBtn = root.querySelector('#br-same');
        const newBtn = root.querySelector('#br-new');
        if (sameBtn) {
          sameBtn.addEventListener('click', () => {
            App.Audio.reveal();
            runRanking(themeObj, App.UI.shuffle(themeObj.items || []).slice(0, 5));
          });
        }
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
  // 17. 5 SANİYE KURALI (5 SECOND RULE)
  // =========================================================================
  function launchFiveSeconds(root) {
    let selectedPackId = (App.Store.getPacks('fiveSeconds')[0] || {}).id;
    let fsKey = 'fiveSeconds:' + selectedPackId;
    let deck = App.UI.smartShuffle(fsKey, App.Store.getPack('fiveSeconds', selectedPackId)?.items || []);
    let idx = 0;
    let autoRotate = true;
    let running = false;
    let finished = false;
    let timeLeft = 5;
    let timerId = null;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    App.UI.setCleanup(stopTimer);

    function startCountdown() {
      stopTimer();
      running = true;
      finished = false;
      timeLeft = 5;
      App.Audio.beep(true);
      render();
      timerId = setInterval(() => {
        timeLeft--;
        App.UI.updateTimerRing(root.querySelector('#fs-ring-slot'), timeLeft, 5);
        if (timeLeft > 0 && timeLeft <= 3) App.Audio.beep(timeLeft === 1);
        if (timeLeft <= 0) {
          stopTimer();
          running = false;
          finished = true;
          App.Audio.timeUp();
          render();
        }
      }, 1000);
    }

    function nextCard(won) {
      stopTimer();
      const team = App.Store.getActiveTeam();
      if (won) {
        App.Store.addScore(team.id, 1);
        App.Audio.correct();
        App.UI.burstFX(['#22c55e', '#38bdf8', '#fbbf24']);
        App.UI.toast(`${team.name} +1 puan!`, 'success');
      } else {
        App.Audio.pass();
      }
      if (autoRotate) App.Store.rotateActiveTeam();
      if (deck[idx % deck.length]) App.UI.markSeen(fsKey, deck[idx % deck.length], deck.length);
      idx++;
      running = false;
      finished = false;
      timeLeft = 5;
      render();
    }

    function render() {
      const q = deck[idx % Math.max(1, deck.length)];
      const team = App.Store.getActiveTeam();

      root.innerHTML = `
        <div class="play-stage">
          <div class="panel" style="margin-bottom:0;">
            ${H.renderPackSelector('fiveSeconds', selectedPackId)}
            <div class="toggle-row" style="padding-bottom:0;">
              <div>
                <strong>Otomatik Takım Değiştir</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">Sıra: <span class="team-dot" style="background:${team.color};vertical-align:middle;"></span> <strong>${App.UI.escapeHtml(team.name)} (${team.score})</strong></div>
              </div>
              <button class="switch ${autoRotate ? 'on' : ''}" id="fs-rot"></button>
            </div>
          </div>

          ${!q ? `<div class="alert alert-warn">Seçili paket boş!</div>` : `
            <div class="timer-ring-bar">
              <div style="display:flex;align-items:center;gap:12px;">
                <div id="fs-ring-slot">${App.UI.renderTimerRing(timeLeft, 5)}</div>
                <div>
                  <div class="section-label" style="margin:0;">5 Saniye Kuralı</div>
                  <div style="font-weight:800;font-size:0.9rem;color:${finished ? '#ff5470' : 'var(--text-secondary)'};">
                    ${running ? 'Hemen 3 tane say!' : finished ? 'SÜRE DOLDU!' : 'Hazır olduğunda başlat'}
                  </div>
                </div>
              </div>
              <span class="badge">${(idx % deck.length) + 1}/${deck.length}</span>
            </div>

            <div class="hero-card" style="min-height:220px;background:linear-gradient(155deg,#0c4a6e 0%,#121420 100%);border-color:rgba(14,165,233,0.45);">
              <span class="badge" style="margin-bottom:12px;background:rgba(14,165,233,0.22);color:#7dd3fc;">${App.UI.escapeHtml(team.name)}</span>
              <div class="hero-card-question">${App.UI.escapeHtml(q)}</div>
            </div>

            ${!running && !finished ? `
              <button class="btn btn-primary btn-lg btn-block" id="fs-go">5 SANİYEYİ BAŞLAT</button>
            ` : `
              <div class="btn-row">
                <button class="btn btn-danger btn-lg" id="fs-fail">YANDI / GEÇ</button>
                <button class="btn btn-success btn-lg" id="fs-win">BAŞARDI (+1)</button>
              </div>
            `}
          `}
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => {
        selectedPackId = e.target.value;
        deck = App.UI.shuffle(App.Store.getPack('fiveSeconds', selectedPackId)?.items || []);
        idx = 0;
        stopTimer();
        running = false;
        finished = false;
        timeLeft = 5;
        render();
      });
      root.querySelector('#fs-rot').addEventListener('click', () => {
        autoRotate = !autoRotate;
        App.Audio.tap();
        render();
      });

      const goBtn = root.querySelector('#fs-go');
      const winBtn = root.querySelector('#fs-win');
      const failBtn = root.querySelector('#fs-fail');
      if (goBtn) goBtn.addEventListener('click', startCountdown);
      if (winBtn) winBtn.addEventListener('click', () => nextCard(true));
      if (failBtn) failBtn.addEventListener('click', () => nextCard(false));
    }

    render();
  }

  // =========================================================================
  // 18. SAHTE RESSAM (FAKE ARTIST — TOUCH CANVAS DRAWING)
  // =========================================================================
  function launchFakeArtist(root) {
    const INK_COLORS = [
      '#e11d48', '#2563eb', '#16a34a', '#d97706', '#9333ea',
      '#0891b2', '#ea580c', '#db2777', '#4f46e5', '#0f766e'
    ];
    let selectedPackId = (App.Store.getPacks('fakeArtist')[0] || {}).id;
    let useShared = App.Store.getPlayers().length >= 3;
    let manualCount = 4;
    let totalRounds = 2;

    function renderSetup() {
      App.UI.runCleanup();
      const shared = App.Store.getPlayers();
      if (useShared && shared.length < 3) useShared = false;

      root.innerHTML = `
        <div class="panel view-enter">
          <div class="panel-title">Sahte Ressam Ayarları</div>
          ${H.renderPackSelector('fakeArtist', selectedPackId)}
          <div style="margin-bottom:12px;">
            <span class="section-label">Oyuncu Kaynağı</span>
            <div class="chip-group">
              <button class="chip ${useShared ? 'active' : ''}" id="fa-shared" ${shared.length < 3 ? 'disabled' : ''}>Ortak Liste (${shared.length})</button>
              <button class="chip ${!useShared ? 'active' : ''}" id="fa-manual">Sayıyla Oyna (3–10)</button>
            </div>
          </div>
          ${!useShared ? `
            <div style="margin-bottom:12px;">
              <span class="section-label">Oyuncu Sayısı: ${manualCount}</span>
              <div class="chip-group">
                ${[3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<button class="chip ${manualCount === n ? 'active' : ''}" data-fac="${n}">${n}</button>`).join('')}
              </div>
            </div>
          ` : `<div class="alert alert-info">Oyuncular: <strong>${shared.map((p) => App.UI.escapeHtml(p.name)).join(', ')}</strong></div>`}

          <div style="margin-bottom:14px;">
            <span class="section-label">Çizim Turu Sayısı</span>
            <div class="chip-group">
              ${[1, 2, 3].map((r) => `<button class="chip ${totalRounds === r ? 'active' : ''}" data-far="${r}">${r} Tur</button>`).join('')}
            </div>
          </div>

          <div class="alert alert-info">
            Herkes kelimeyi görür, <strong>1 Sahte Ressam</strong> sadece kategoriyi bilir! Sırayla herkes tuvale <strong>tek bir çizgi</strong> ekler.
          </div>
          <button class="btn btn-primary btn-lg btn-block" id="fa-start">Kelimeleri Dağıt</button>
        </div>
      `;

      root.querySelector('#pack-select').addEventListener('change', (e) => { selectedPackId = e.target.value; });
      root.querySelector('#fa-shared').addEventListener('click', () => { useShared = true; App.Audio.tap(); renderSetup(); });
      root.querySelector('#fa-manual').addEventListener('click', () => { useShared = false; App.Audio.tap(); renderSetup(); });
      root.querySelectorAll('[data-fac]').forEach((b) => b.addEventListener('click', () => { manualCount = Number(b.dataset.fac); App.Audio.tap(); renderSetup(); }));
      root.querySelectorAll('[data-far]').forEach((b) => b.addEventListener('click', () => { totalRounds = Number(b.dataset.far); App.Audio.tap(); renderSetup(); }));

      root.querySelector('#fa-start').addEventListener('click', () => {
        const items = H.checkPackItems('fakeArtist', selectedPackId);
        if (!items) return;
        const smart = App.UI.smartShuffle('fakeArtist:' + selectedPackId, items);
        const pick = smart[0];
        App.UI.markSeen('fakeArtist:' + selectedPackId, pick, items.length);
        const names = useShared ? shared.map((p) => p.name) : Array.from({ length: manualCount }, (_, i) => `Ressam ${i + 1}`);
        const artists = names.map((name, i) => ({
          name,
          color: INK_COLORS[i % INK_COLORS.length]
        }));
        const fakeIdx = Math.floor(Math.random() * artists.length);
        App.Audio.reveal();
        runReveal(artists, fakeIdx, pick);
      });
    }

    function runReveal(artists, fakeIdx, pick) {
      let idx = 0;
      function render() {
        const a = artists[idx];
        const isFake = idx === fakeIdx;
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="text-align:center;">
              <span class="badge">Gizli Kelime (${idx + 1}/${artists.length})</span>
              <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;">
                <span class="team-dot" style="background:${a.color};width:18px;height:18px;"></span>
                <h2 style="margin:0;font-size:1.5rem;">${App.UI.escapeHtml(a.name)}</h2>
              </div>
              <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">Kalem rengin yukarıdaki nokta rengi olacak!</p>
            </div>

            <div class="secret-card ${isFake ? 'impostor' : ''}" id="fa-card">
              <div class="hold-hidden">
                <div class="hold-ring" style="margin:0 auto 14px;">${App.Icons.fingerprint}</div>
                <div style="font-size:1.15rem;font-weight:900;">Basılı Tutarak Gör</div>
              </div>
              <div class="hold-revealed hidden">
                <span class="badge" style="margin-bottom:8px;">Kategori: ${App.UI.escapeHtml(pick.category)}</span>
                ${isFake
                  ? `<div style="font-size:1.75rem;font-weight:950;color:#fb7185;">SAHTE RESSAMSIN!</div>
                     <div class="hero-card-sub">Kelimeyi bilmiyorsun! Diğerlerinin çizgilerine bakıp çaktırmadan uyumlu bir çizgi ekle.</div>`
                  : `<div class="hero-card-word" style="color:#4ade80;">${App.UI.escapeHtml(pick.word)}</div>
                     <div class="hero-card-sub">Çok bariz çizme, Sahte Ressam kelimeyi anlayabilir!</div>`}
              </div>
            </div>

            <button class="btn btn-primary btn-lg btn-block" id="fa-next" disabled>
              ${idx + 1 < artists.length ? 'Sıradakine Ver' : 'Çizim Tuvalini Aç'}
            </button>
          </div>
        `;
        const nextBtn = root.querySelector('#fa-next');
        H.bindHoldToReveal(root.querySelector('#fa-card'), () => { nextBtn.disabled = false; });
        nextBtn.addEventListener('click', () => {
          App.Audio.tap();
          idx++;
          if (idx < artists.length) render();
          else runDrawing(artists, fakeIdx, pick);
        });
      }
      render();
    }

    function runDrawing(artists, fakeIdx, pick) {
      const strokes = []; // { color, points: [{x,y}] }
      let turn = 0;
      const totalTurns = artists.length * totalRounds;
      let currentStroke = null;
      let hasDrawnThisTurn = false;

      function redraw(canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 6;
        const all = currentStroke ? [...strokes, currentStroke] : strokes;
        all.forEach((st) => {
          if (!st.points.length) return;
          ctx.strokeStyle = st.color;
          ctx.beginPath();
          ctx.moveTo(st.points[0].x, st.points[0].y);
          for (let i = 1; i < st.points.length; i++) {
            ctx.lineTo(st.points[i].x, st.points[i].y);
          }
          if (st.points.length === 1) {
            ctx.lineTo(st.points[0].x + 0.5, st.points[0].y + 0.5);
          }
          ctx.stroke();
        });
      }

      function render() {
        const artistIdx = turn % artists.length;
        const roundNum = Math.floor(turn / artists.length) + 1;
        const artist = artists[artistIdx];

        root.innerHTML = `
          <div class="play-stage">
            <div class="panel" style="margin-bottom:0;padding:12px 14px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="team-dot" style="background:${artist.color};width:16px;height:16px;"></span>
                  <strong>${App.UI.escapeHtml(artist.name)}</strong>
                </div>
                <span class="badge">Tur ${roundNum}/${totalRounds} · ${App.UI.escapeHtml(pick.category)}</span>
              </div>
              <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">
                ${hasDrawnThisTurn ? 'Çizgin eklendi! Sıradaki ressama geçebilirsin.' : 'Parmağını kaldırmadan TEK BİR çizgi çiz!'}
              </div>
            </div>

            <div class="canvas-frame">
              <canvas id="fa-canvas" class="draw-canvas" width="640" height="480"></canvas>
            </div>

            <div class="btn-row">
              <button class="btn btn-secondary" id="fa-undo" ${!hasDrawnThisTurn ? 'disabled' : ''}>Çizgimi Geri Al</button>
              <button class="btn btn-success" id="fa-pass" ${!hasDrawnThisTurn ? 'disabled' : ''}>
                ${turn + 1 < totalTurns ? 'Sıradakine Ver' : 'Oylamaya Geç'}
              </button>
            </div>
          </div>
        `;

        const canvas = root.querySelector('#fa-canvas');
        redraw(canvas);

        let drawing = false;
        const toCanvasPt = (e) => {
          const rect = canvas.getBoundingClientRect();
          return {
            x: ((e.clientX - rect.left) / rect.width) * canvas.width,
            y: ((e.clientY - rect.top) / rect.height) * canvas.height
          };
        };

        canvas.addEventListener('pointerdown', (e) => {
          if (hasDrawnThisTurn) return;
          e.preventDefault();
          drawing = true;
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
          currentStroke = { color: artist.color, points: [toCanvasPt(e)] };
          redraw(canvas);
        });
        canvas.addEventListener('pointermove', (e) => {
          if (!drawing || !currentStroke) return;
          e.preventDefault();
          currentStroke.points.push(toCanvasPt(e));
          redraw(canvas);
        });
        const finishStroke = () => {
          if (!drawing || !currentStroke) return;
          drawing = false;
          strokes.push(currentStroke);
          currentStroke = null;
          hasDrawnThisTurn = true;
          App.Audio.tap();
          render();
        };
        canvas.addEventListener('pointerup', finishStroke);
        canvas.addEventListener('pointercancel', finishStroke);

        root.querySelector('#fa-undo').addEventListener('click', () => {
          if (!hasDrawnThisTurn) return;
          strokes.pop();
          hasDrawnThisTurn = false;
          App.Audio.pass();
          render();
        });
        root.querySelector('#fa-pass').addEventListener('click', () => {
          turn++;
          hasDrawnThisTurn = false;
          App.Audio.tap();
          if (turn < totalTurns) {
            render();
          } else {
            const snapshot = canvas.toDataURL('image/png');
            runVote(artists, fakeIdx, pick, snapshot);
          }
        });
      }

      render();
    }

    function runVote(artists, fakeIdx, pick, snapshotUrl) {
      let voted = null;
      let awarded = false;

      function render() {
        const activeTeam = App.Store.getActiveTeam();
        const found = voted === fakeIdx;
        root.innerHTML = `
          <div class="play-stage view-enter">
            <div class="panel" style="margin-bottom:0;text-align:center;">
              <span class="badge" style="margin-bottom:8px;">Eser Tamamlandı · Kategori: ${App.UI.escapeHtml(pick.category)}</span>
              <div class="canvas-frame" style="margin:8px 0 12px;">
                <img src="${snapshotUrl}" alt="Ortak çizim" style="width:100%;height:100%;display:block;object-fit:contain;">
              </div>
              ${voted === null ? `
                <h3 style="margin:0 0 10px;font-size:1.05rem;">Sahte Ressam Kim? Oylayın!</h3>
                <div class="list-stack">
                  ${artists.map((a, i) => `
                    <button class="list-item" data-fa-vote="${i}">
                      <div style="display:flex;align-items:center;gap:10px;">
                        <span class="team-dot" style="background:${a.color};width:15px;height:15px;"></span>
                        <strong>${App.UI.escapeHtml(a.name)}</strong>
                      </div>
                      <span class="badge">Suçla</span>
                    </button>
                  `).join('')}
                </div>
              ` : `
                <div class="alert ${found ? 'alert-info' : 'alert-danger'}" style="margin-bottom:12px;">
                  ${found
                    ? `DOĞRU TAHMİN! <strong>${App.UI.escapeHtml(artists[fakeIdx].name)}</strong> Sahte Ressamdı! (Kelime: <strong>${App.UI.escapeHtml(pick.word)}</strong>)`
                    : `YANLIŞ! <strong>${App.UI.escapeHtml(artists[voted].name)}</strong> masumdu. Sahte Ressam <strong>${App.UI.escapeHtml(artists[fakeIdx].name)}</strong> idi! (Kelime: <strong>${App.UI.escapeHtml(pick.word)}</strong>)`}
                </div>
                <div class="list-stack">
                  ${!awarded ? `<button class="btn btn-success btn-block" id="fa-award">+1 Puan (${App.UI.escapeHtml(activeTeam.name)})</button>` : ''}
                  <button class="btn btn-primary btn-lg btn-block" id="fa-again">Yeni Çizim Başlat</button>
                </div>
              `}
            </div>
          </div>
        `;

        root.querySelectorAll('[data-fa-vote]').forEach((btn) => {
          btn.addEventListener('click', () => {
            voted = Number(btn.dataset.faVote);
            if (voted === fakeIdx) {
              App.Audio.correct();
              App.UI.burstFX(['#22c55e', '#14b8a6', '#fbbf24']);
            } else {
              App.Audio.error();
            }
            render();
          });
        });

        const awBtn = root.querySelector('#fa-award');
        if (awBtn) {
          awBtn.addEventListener('click', () => {
            App.Store.addScore(activeTeam.id, 1);
            awarded = true;
            App.Audio.correct();
            App.UI.toast(`${activeTeam.name} +1 puan kazandı!`, 'success');
            render();
          });
        }
        const agBtn = root.querySelector('#fa-again');
        if (agBtn) agBtn.addEventListener('click', () => { App.Audio.tap(); renderSetup(); });
      }

      render();
    }

    renderSetup();
  }

  App.Games.register('wavelength', launchWavelength);
  App.Games.register('vampireVillage', launchVampireVillage);
  App.Games.register('blindRanking', launchBlindRanking);
  App.Games.register('fiveSeconds', launchFiveSeconds);
  App.Games.register('fakeArtist', launchFakeArtist);
})();
