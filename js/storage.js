(function () {
  const STORAGE_KEY = 'parti_kutusu_state_v1';
  const CURRENT_DATA_VERSION = 5;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Math.random().toString(36).slice(2, 9);
  }

  function createInitialState() {
    return {
      version: 1,
      dataVersion: CURRENT_DATA_VERSION,
      players: [
        { id: uid('p'), name: 'Ece' },
        { id: uid('p'), name: 'Kaan' },
        { id: uid('p'), name: 'Zeynep' },
        { id: uid('p'), name: 'Mert' }
      ],
      teams: [
        { id: uid('t'), name: 'Mavi Takım', color: '#6366f1', score: 0 },
        { id: uid('t'), name: 'Kırmızı Takım', color: '#f43f5e', score: 0 }
      ],
      activeTeamIndex: 0,
      settings: {
        sound: true,
        vibration: true,
        wakeLock: true
      },
      recentGames: [],
      seenItems: {},
      packs: deepClone(window.PartiApp.DEFAULT_PACKS)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      const needsDataUpgrade = (parsed.dataVersion || 1) < CURRENT_DATA_VERSION;

      const merged = {
        version: 1,
        dataVersion: CURRENT_DATA_VERSION,
        players: Array.isArray(parsed.players) ? parsed.players : base.players,
        teams: Array.isArray(parsed.teams) && parsed.teams.length >= 2 && parsed.teams.length <= 4
          ? parsed.teams
          : base.teams,
        activeTeamIndex: typeof parsed.activeTeamIndex === 'number' ? parsed.activeTeamIndex : 0,
        settings: Object.assign({}, base.settings, parsed.settings || {}),
        recentGames: Array.isArray(parsed.recentGames) ? parsed.recentGames.slice(0, 5) : [],
        seenItems: parsed.seenItems && typeof parsed.seenItems === 'object' ? parsed.seenItems : {},
        packs: Object.assign({}, base.packs, parsed.packs || {})
      };

      // Ensure every game has an array of packs, and refresh default packs on data upgrade
      // while preserving any custom user packs (isDefault: false)
      window.PartiApp.GAMES.forEach((g) => {
        const freshDefaults = deepClone(window.PartiApp.DEFAULT_PACKS[g.id] || []);
        if (!Array.isArray(merged.packs[g.id]) || merged.packs[g.id].length === 0) {
          merged.packs[g.id] = freshDefaults;
        } else if (needsDataUpgrade) {
          const customPacks = merged.packs[g.id].filter((p) => !p.isDefault);
          merged.packs[g.id] = [...freshDefaults, ...customPacks];
        }
      });

      if (merged.activeTeamIndex >= merged.teams.length) {
        merged.activeTeamIndex = 0;
      }

      if (needsDataUpgrade) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch (_) {}
      }

      return merged;
    } catch (e) {
      return createInitialState();
    }
  }

  let state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Storage full or unavailable
    }
  }

  window.PartiApp.Store = {
    getState() {
      return state;
    },
    save,

    // Players
    getPlayers() {
      return state.players;
    },
    addPlayer(name) {
      const clean = String(name || '').trim();
      if (!clean) return null;
      const p = { id: uid('p'), name: clean };
      state.players.push(p);
      save();
      return p;
    },
    updatePlayer(id, name) {
      const clean = String(name || '').trim();
      if (!clean) return false;
      const target = state.players.find((p) => p.id === id);
      if (!target) return false;
      target.name = clean;
      save();
      return true;
    },
    removePlayer(id) {
      state.players = state.players.filter((p) => p.id !== id);
      save();
    },

    // Teams & Scores
    getTeams() {
      return state.teams;
    },
    getActiveTeam() {
      return state.teams[state.activeTeamIndex] || state.teams[0];
    },
    setActiveTeamIndex(idx) {
      if (idx >= 0 && idx < state.teams.length) {
        state.activeTeamIndex = idx;
        save();
      }
    },
    rotateActiveTeam() {
      state.activeTeamIndex = (state.activeTeamIndex + 1) % state.teams.length;
      save();
      return this.getActiveTeam();
    },
    addTeam() {
      if (state.teams.length >= 4) return null;
      const defaults = [
        { name: 'Yeşil Takım', color: '#10b981' },
        { name: 'Sarı Takım', color: '#f59e0b' }
      ];
      const pick = defaults[state.teams.length - 2] || { name: 'Takım ' + (state.teams.length + 1), color: '#a855f7' };
      const team = { id: uid('t'), name: pick.name, color: pick.color, score: 0 };
      state.teams.push(team);
      save();
      return team;
    },
    removeTeam(id) {
      if (state.teams.length <= 2) return false;
      state.teams = state.teams.filter((t) => t.id !== id);
      if (state.activeTeamIndex >= state.teams.length) {
        state.activeTeamIndex = 0;
      }
      save();
      return true;
    },
    updateTeam(id, patch) {
      const t = state.teams.find((x) => x.id === id);
      if (!t) return false;
      if (typeof patch.name === 'string' && patch.name.trim()) t.name = patch.name.trim();
      if (typeof patch.color === 'string') t.color = patch.color;
      save();
      return true;
    },
    addScore(teamId, delta) {
      const t = state.teams.find((x) => x.id === teamId);
      if (!t) return;
      t.score = Math.max(0, (t.score || 0) + delta);
      save();
    },
    resetScores() {
      state.teams.forEach((t) => {
        t.score = 0;
      });
      save();
    },

    // Settings
    getSettings() {
      return state.settings;
    },
    updateSettings(patch) {
      Object.assign(state.settings, patch);
      save();
    },

    // Recent Games
    getRecentGames() {
      return state.recentGames || [];
    },
    recordRecentGame(gameId) {
      state.recentGames = [gameId, ...(state.recentGames || []).filter((id) => id !== gameId)].slice(0, 5);
      save();
    },

    // Smart No-Repeat Seen Items
    getSeenKeys(deckKey) {
      return Array.isArray(state.seenItems && state.seenItems[deckKey]) ? state.seenItems[deckKey] : [];
    },
    markSeenKey(deckKey, sig, maxTotal) {
      if (!state.seenItems || typeof state.seenItems !== 'object') state.seenItems = {};
      const list = Array.isArray(state.seenItems[deckKey]) ? state.seenItems[deckKey] : [];
      if (!list.includes(sig)) {
        list.push(sig);
        if (maxTotal && list.length >= maxTotal) {
          state.seenItems[deckKey] = [];
        } else {
          state.seenItems[deckKey] = list;
        }
        save();
      }
    },
    resetSeenDecks() {
      state.seenItems = {};
      save();
    },

    // Packs
    getPacks(gameId) {
      return state.packs[gameId] || [];
    },
    getPack(gameId, packId) {
      const list = this.getPacks(gameId);
      return list.find((p) => p.id === packId) || list[0] || null;
    },
    createPack(gameId, name) {
      const clean = String(name || '').trim();
      if (!clean) return null;
      const pack = {
        id: uid('pack'),
        name: clean,
        isDefault: false,
        items: []
      };
      state.packs[gameId] = state.packs[gameId] || [];
      state.packs[gameId].push(pack);
      save();
      return pack;
    },
    deletePack(gameId, packId) {
      const list = state.packs[gameId] || [];
      if (list.length <= 1) return false;
      state.packs[gameId] = list.filter((p) => p.id !== packId);
      save();
      return true;
    },
    addItemToPack(gameId, packId, item) {
      const pack = this.getPack(gameId, packId);
      if (!pack) return false;
      pack.items.unshift(item);
      save();
      return true;
    },
    removeItemFromPack(gameId, packId, index) {
      const pack = this.getPack(gameId, packId);
      if (!pack || index < 0 || index >= pack.items.length) return false;
      pack.items.splice(index, 1);
      save();
      return true;
    },
    resetGamePacks(gameId) {
      if (window.PartiApp.DEFAULT_PACKS[gameId]) {
        state.packs[gameId] = deepClone(window.PartiApp.DEFAULT_PACKS[gameId]);
        save();
      }
    },

    // Export / Import JSON
    exportPacksJSON() {
      return JSON.stringify(
        {
          app: 'PartiKutusu',
          exportedAt: new Date().toISOString(),
          version: 1,
          packs: state.packs
        },
        null,
        2
      );
    },
    importPacksJSON(rawText) {
      const data = JSON.parse(rawText);
      const sourcePacks = data && data.packs ? data.packs : data;
      if (!sourcePacks || typeof sourcePacks !== 'object') {
        throw new Error('Geçersiz paket dosyası formatı.');
      }
      let importedCount = 0;
      window.PartiApp.GAMES.forEach((g) => {
        if (Array.isArray(sourcePacks[g.id])) {
          const validPacks = sourcePacks[g.id].filter(
            (p) => p && typeof p.name === 'string' && Array.isArray(p.items)
          );
          if (validPacks.length > 0) {
            state.packs[g.id] = validPacks.map((p) => ({
              id: p.id || uid('pack'),
              name: p.name,
              isDefault: Boolean(p.isDefault),
              items: p.items
            }));
            importedCount += validPacks.length;
          }
        }
      });
      if (importedCount === 0) {
        throw new Error('Dosyada geçerli oyun paketi bulunamadı.');
      }
      save();
      return importedCount;
    },

    resetAll() {
      state = createInitialState();
      save();
    }
  };
})();
