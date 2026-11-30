// ============================================================================
// GUGUGAGA · OBSIDIAN PIXEL DECK — RUNTIME MOD FOR ORCA
// Connects live Orca Zustand store + DOM to:
//   00 Obsidian Workspace Chrome
//   01 Party Showcase Cards (10 CLI skins x 8 Model Portraits x 3 Penguin states)
//   02 4-Tier Adaptive Sidebar Shrink (320px / 196px / 140px / 64px)
//   03 28px Split-Pane Deck (t125 address, 2px pulsing top bar, 2x3 grip, actions)
//   04 Files · Changes · Inbox Soft-Wrap & Diff Stats Bar
// ============================================================================
let useAppStore = null;
try {
  const storeMod = await import(new URL('./assets/store-DdVImE3F.js', window.location.href).href);
  useAppStore = storeMod.n;
} catch (e) {
  console.warn('[GUGUGAGA] Store import fallback:', e);
}

const SPRITE_BASE = 'file:///C:/Users/xiany/Documents/ChatGPT/orca/gugugaga/sprites';

const CLI_PROFILES = {
  claude:   { label: 'CLAUDE',   cliKey: 'claude',   portrait: 'portrait-claude.png',   defaultModel: 'claude-opus-4-6',      effort: 'high',  dots: 4 },
  codex:    { label: 'CODEX',    cliKey: 'codex',    portrait: 'portrait-codex.png',    defaultModel: 'o3-mini',              effort: 'xhigh', dots: 5 },
  opencode: { label: 'OPENCODE', cliKey: 'opencode', portrait: 'portrait-grok.png',     defaultModel: 'grok-4',               effort: 'med',   dots: 3 },
  gemini:   { label: 'GEMINI',   cliKey: 'gemini',   portrait: 'portrait-gemini.png',   defaultModel: 'gemini-2.5-pro',       effort: 'high',  dots: 4 },
  qwen:     { label: 'QWEN',     cliKey: 'qwen',     portrait: 'portrait-qwen.png',     defaultModel: 'qwen3-coder',          effort: 'high',  dots: 4 },
  kimi:     { label: 'KIMI',     cliKey: 'kimi',     portrait: 'portrait-kimi.png',     defaultModel: 'kimi-k2',              effort: 'med',   dots: 3 },
  agy:      { label: 'AGY',      cliKey: 'agy',      portrait: 'portrait-gemini.png',   defaultModel: 'Gemini 4 Hydrogen',    effort: 'high',  dots: 4 },
  pi:       { label: 'PI',       cliKey: 'pi',       portrait: 'portrait-deepseek.png', defaultModel: 'deepseek-v4.1-flash',  effort: 'high',  dots: 4 },
  deepseek: { label: 'PI',       cliKey: 'pi',       portrait: 'portrait-deepseek.png', defaultModel: 'deepseek-v4.1-flash',  effort: 'high',  dots: 4 },
  hermes:   { label: 'HERMES',   cliKey: 'hermes',   portrait: 'portrait-claude.png',   defaultModel: 'hermes-3-llama-405b',  effort: 'high',  dots: 4 },
};

const SHOWCASE_PARTY_FALLBACK = [
  {
    id: 'gugu-party-1',
    slotTag: '▸ #auth',
    cli: 'claude',
    cliLabel: 'CLAUDE',
    model: 'claude-opus-4-6',
    effort: 'high · login-flow',
    dots: 4,
    branch: 'feat/auth-refactor',
    status: 'working',
    statusLabel: 'WORKING',
    portrait: 'portrait-claude.png',
  },
  {
    id: 'gugu-party-2',
    slotTag: '▸ #2',
    cli: 'codex',
    cliLabel: 'CODEX',
    model: 'o3-mini',
    effort: 'xhigh',
    dots: 5,
    branch: 'layout-gugugaga',
    status: 'needs-you',
    statusLabel: 'NEEDS YOU',
    portrait: 'portrait-codex.png',
  },
  {
    id: 'gugu-party-3',
    slotTag: '▸ #1',
    cli: 'qwen',
    cliLabel: 'QWEN',
    model: 'qwen3-coder',
    effort: 'high',
    dots: 4,
    branch: 'layout-gugugaga',
    status: 'working',
    statusLabel: 'WORKING',
    portrait: 'portrait-qwen.png',
  },
  {
    id: 'gugu-party-4',
    slotTag: '#3',
    cli: 'opencode',
    cliLabel: 'OPENCODE',
    model: 'grok-4',
    effort: 'med',
    dots: 3,
    branch: 'api-gateway',
    status: 'done',
    statusLabel: 'DONE',
    portrait: 'portrait-grok.png',
  },
];

const FULL_SHOWCASE_DECK_CARDS = [
  { slotTag: '▸ #auth', cli: 'claude',   cliLabel: 'CLAUDE',   model: 'claude-opus-4-6',   effort: 'high · login-flow', dots: 4, branch: 'feat/auth-refactor', status: 'working',   statusLabel: 'WORKING',   portrait: 'portrait-claude.png' },
  { slotTag: '#1',      cli: 'gemini',   cliLabel: 'GEMINI',   model: 'gemini-2.5-pro',    effort: 'high',              dots: 4, branch: 'herdr-desktop',      status: 'idle',      statusLabel: 'IDLE',      portrait: 'portrait-gemini.png' },
  { slotTag: '▸ #2',    cli: 'codex',    cliLabel: 'CODEX',    model: 'o3-mini',           effort: 'xhigh',             dots: 5, branch: 'layout-gugugaga',    status: 'needs-you', statusLabel: 'NEEDS YOU', portrait: 'portrait-codex.png' },
  { slotTag: '▸ #1',    cli: 'qwen',     cliLabel: 'QWEN',     model: 'qwen3-coder',       effort: 'high',              dots: 4, branch: 'layout-gugugaga',    status: 'working',   statusLabel: 'WORKING',   portrait: 'portrait-qwen.png' },
  { slotTag: '#3',      cli: 'opencode', cliLabel: 'OPENCODE', model: 'grok-4',            effort: 'med',               dots: 3, branch: 'api-gateway',        status: 'done',      statusLabel: 'DONE',      portrait: 'portrait-grok.png' },
  { slotTag: '#2',      cli: 'kimi',     cliLabel: 'KIMI',     model: 'kimi-k2',           effort: 'med',               dots: 3, branch: 'docs-sync',          status: 'idle',      statusLabel: 'IDLE',      portrait: 'portrait-kimi.png' },
];

const SHRINK_DEMO_CARDS = [
  { slotTag: '#1', cli: 'agy', cliLabel: 'AGY', model: 'Gemini 4 Hydrogen',   effort: 'high', dots: 4, branch: 'layout-gugugaga', status: 'working', statusLabel: 'WORKING', portrait: 'portrait-gemini.png' },
  { slotTag: '#1', cli: 'agy', cliLabel: 'AGY', model: 'Gemini 4 Neon',       effort: 'high', dots: 4, branch: 'layout-gugugaga', status: 'idle',    statusLabel: 'IDLE',    portrait: 'portrait-gemini.png' },
  { slotTag: '#1', cli: 'pi',  cliLabel: 'PI',  model: 'deepseek-v4.1-flash', effort: 'high', dots: 4, branch: 'layout-gugugaga', status: 'working', statusLabel: 'WORKING', portrait: 'portrait-deepseek.png' },
  { slotTag: '#1', cli: 'pi',  cliLabel: 'PI',  model: 'deepseek-v4.1-flash', effort: 'high', dots: 4, branch: 'layout-gugugaga', status: 'idle',    statusLabel: 'IDLE',    portrait: 'portrait-deepseek.png' },
];

const GUGU_CHANGES_ITEMS = [
  {
    kind: 'M',
    dir: '',
    file: 'RECIPE.md',
    add: 95,
    del: 75,
    hunk: '@@ -1,14 +1,16 @@',
    diff: [
      { ln: '1', sign: ' ', type: 'ctx', text: '# Gugugaga' },
      { ln: '2', sign: ' ', type: 'ctx', text: '' },
      { ln: '3', sign: '-', type: 'del', text: 'A Herdr window rebuilt as an arctic pixel base: the sidebar becomes an igloo-lit outline tree of machines and spaces, agents are "party members" with animated full-body sprites and a status plate, tabs carry the same face and status pill, and the whole thing sits on a deep ice-blue theme. Windows-first, macOS-aware.' },
      { ln: '3', sign: '+', type: 'add', text: 'A Herdr window rebuilt as an **Obsidian Pixel Base**: neutral charcoal-obsidian surfaces (#07090d / #0b0e14 / #10141c), zero-radius rounded(0) frames, 4-tier responsive sidebar shrinking (320px -> 196px -> 140px -> 64px rail), unified Party showcase cards across 10 CLI frame skins x 8 model portraits + 3-state penguin sprites, a custom 28px split-pane header (gugugaga-pane), and integrated soft-wrapping Files / Changes panels with right-click open/reveal (gugugaga-files). Windows-first, macOS-aware.' },
    ],
  },
  { kind: 'M', dir: 'layouts/', file: 'gugugaga.json', add: 19, del: 17, hunk: '@@ -8,10 +8,12 @@', diff: [{ ln: '8', sign: ' ', type: 'ctx', text: '  "theme": "obsidian-pixel-deck",' }, { ln: '9', sign: '-', type: 'del', text: '  "sidebarDefaultWidth": 280,' }, { ln: '9', sign: '+', type: 'add', text: '  "sidebarDefaultWidth": 320,' }, { ln: '10', sign: '+', type: 'add', text: '  "sidebarShrinkTiers": [320, 196, 140, 64]' }] },
  { kind: 'M', dir: 'mods/gugugaga-agents/', file: 'main.js', add: 166, del: 87, hunk: '@@ -42,8 +42,15 @@', diff: [{ ln: '42', sign: '-', type: 'del', text: 'const CLI_SKINS = ["claude", "codex"];' }, { ln: '42', sign: '+', type: 'add', text: 'const CLI_SKINS = ["claude", "codex", "opencode", "gemini", "qwen", "kimi", "agy", "pi", "hermes"];' }] },
  { kind: 'M', dir: 'mods/gugugaga-chrome/', file: 'main.js', add: 9, del: 6, hunk: '@@ -1,6 +1,9 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: 'export const PANE_DECK_HEIGHT = 28;' }] },
  { kind: 'M', dir: 'mods/gugugaga-spaces/', file: 'main.js', add: 30, del: 186, hunk: '@@ -12,20 +12,8 @@', diff: [{ ln: '12', sign: '+', type: 'add', text: '// 4-tier adaptive sidebar shrink controller (320 -> 196 -> 140 -> 64)' }] },
  { kind: 'M', dir: 'mods/gugugaga-tabs/', file: 'main.js', add: 43, del: 19, hunk: '@@ -5,7 +5,14 @@', diff: [{ ln: '5', sign: '+', type: 'add', text: '// Pixel portrait & status pill mounted on active workspace tabs' }] },
  { kind: 'M', dir: 'mods/gugugaga-toast/', file: 'main.js', add: 20, del: 9, hunk: '@@ -1,4 +1,9 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: '// Zero-radius obsidian toast alerts' }] },
  { kind: 'M', dir: 'mods/inbox/', file: 'main.js', add: 56, del: 14, hunk: '@@ -18,6 +18,22 @@', diff: [{ ln: '18', sign: '+', type: 'add', text: '// Unified agent inbox notification stream' }] },
  { kind: 'A', dir: '', file: 'AGENTS.md', add: 48, del: 0, hunk: '@@ -0,0 +1,48 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: '# GUGUGAGA Multi-Agent Workspace Guidelines' }] },
  { kind: 'A', dir: '', file: 'herdr-shot.png', add: 1, del: 0, hunk: 'Binary file added', diff: [{ ln: '1', sign: '+', type: 'add', text: 'Binary image asset (1280x846 px)' }] },
  { kind: 'A', dir: 'mods/gugugaga-files/', file: 'actions.js', add: 84, del: 0, hunk: '@@ -0,0 +1,84 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: 'export function registerRightClickOpenAndReveal() {}' }] },
  { kind: 'A', dir: 'mods/gugugaga-files/', file: 'changes.js', add: 112, del: 0, hunk: '@@ -0,0 +1,112 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: 'export function renderSoftWrappingDiffViewer() {}' }] },
  { kind: 'A', dir: 'mods/gugugaga-files/', file: 'chevron-down.svg', add: 4, del: 0, hunk: '@@ -0,0 +1,4 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges">...</svg>' }] },
  { kind: 'A', dir: 'mods/gugugaga-files/', file: 'chevron-right.svg', add: 4, del: 0, hunk: '@@ -0,0 +1,4 @@', diff: [{ ln: '1', sign: '+', type: 'add', text: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges">...</svg>' }] },
];

const GUGU_FILES_TREE = [
  { kind: 'dir',  name: 'layouts', open: false },
  { kind: 'dir',  name: 'mods', open: true },
  { kind: 'dir',  name: 'themes', open: false },
  { kind: 'dir',  name: 'tools', open: true },
  { kind: 'file', name: '.gitignore' },
  { kind: 'file', name: 'AGENTS.md' },
  { kind: 'file', name: 'MEME-SPRITE-GUIDE.md' },
  { kind: 'file', name: 'README.en.md' },
  { kind: 'file', name: 'README.md' },
  { kind: 'file', name: 'RECIPE.md' },
];

function resolvePenguinSprite(status) {
  if (status === 'working') return `${SPRITE_BASE}/penguin-working.png`;
  if (status === 'needs-you') return `${SPRITE_BASE}/penguin-needs-you.png`;
  return `${SPRITE_BASE}/penguin-idle.png`;
}

function resolveCliProfile(agentType = '', modelName = '') {
  const key = String(agentType || '').toLowerCase();
  const m = String(modelName || '').toLowerCase();
  if (key.includes('claude')) return CLI_PROFILES.claude;
  if (key.includes('codex')) return CLI_PROFILES.codex;
  if (key.includes('opencode') || m.includes('grok')) return CLI_PROFILES.opencode;
  if (key.includes('qwen') || m.includes('qwen')) return CLI_PROFILES.qwen;
  if (key.includes('kimi') || m.includes('kimi')) return CLI_PROFILES.kimi;
  if (key.includes('dsh') || key.includes('deepseek') || m.includes('deepseek')) return CLI_PROFILES.pi;
  if (key.includes('hermes')) return CLI_PROFILES.hermes;
  if (key.includes('gemini') || key.includes('antigravity')) return CLI_PROFILES.agy;
  return CLI_PROFILES.agy;
}

function renderStatusBadgeContent(status, label) {
  if (status === 'working') {
    return `<span class="gugu-status-bars"><span></span><span></span><span></span></span><span class="gugu-status-label">${label}</span>`;
  }
  if (status === 'needs-you') {
    return `<span>!</span><span class="gugu-status-label">${label}</span>`;
  }
  if (status === 'done') {
    return `<span>✓</span><span class="gugu-status-label">${label}</span>`;
  }
  return `<span>•</span><span class="gugu-status-label">${label}</span>`;
}

function buildPartyCardHtml(item, isSelected = false) {
  const dotsFilled = '•'.repeat(item.dots || 4);
  const dotsEmpty = '·'.repeat(Math.max(0, 5 - (item.dots || 4)));
  const penguinSrc = resolvePenguinSprite(item.status);
  const portraitSrc = `${SPRITE_BASE}/${item.portrait}`;

  return `
    <div class="gugu-party-item ${isSelected ? 'is-selected' : ''}" data-cli="${item.cli}" data-state="${item.status}" data-party-id="${item.id || ''}" data-pane-key="${item.paneKey || ''}" data-tab-id="${item.tabId || ''}" data-worktree-id="${item.worktreeId || ''}">
      <div class="gugu-penguin-slot">
        <div class="gugu-penguin-sprite-wrap">
          <img class="gugu-penguin-sprite gugu-pixel-img" src="${penguinSrc}" alt="${item.status}" />
        </div>
        <div class="gugu-penguin-pedestal">${item.slotTag}</div>
      </div>
      <div class="gugu-card-frame">
        <div class="gugu-cli-plate">
          <span class="gugu-cli-dot"></span>
          <span class="gugu-cli-name">${item.cliLabel}</span>
        </div>
        <div class="gugu-status-pill" data-status="${item.status}">
          ${renderStatusBadgeContent(item.status, item.statusLabel)}
        </div>
        <div class="gugu-card-body">
          <div class="gugu-model-strip">
            <span>✦</span>
            <span>${item.model}</span>
          </div>
          <div class="gugu-effort-row">
            <span class="gugu-effort-dots">${dotsFilled}${dotsEmpty}</span>
            <span>${item.effort}</span>
          </div>
        </div>
        <div class="gugu-branch-plate">
          <span>⑂</span>
          <span>${item.branch}</span>
        </div>
        <div class="gugu-portrait-wrap">
          <img class="gugu-portrait-img gugu-pixel-img" src="${portraitSrc}" alt="${item.model}" />
        </div>
      </div>
    </div>
  `;
}

function collectLivePartyMembers(state) {
  if (!state) return SHOWCASE_PARTY_FALLBACK;
  const members = [];
  const activeWorktreeId = state.activeWorktreeId;
  const unifiedTabs = state.unifiedTabsByWorktree || {};
  const agentStatusMap = state.agentStatusByPaneKey;

  let idx = 1;
  if (agentStatusMap && typeof agentStatusMap.entries === 'function') {
    for (const [paneKey, entry] of agentStatusMap.entries()) {
      const prof = resolveCliProfile(entry?.agentType, entry?.model);
      const rawState = entry?.state || 'idle';
      let status = 'idle';
      let statusLabel = 'IDLE';
      if (rawState === 'working' || rawState === 'monitoring') {
        status = 'working';
        statusLabel = 'WORKING';
      } else if (rawState === 'waiting' || rawState === 'blocked') {
        status = 'needs-you';
        statusLabel = 'NEEDS YOU';
      } else if (rawState === 'completed' || rawState === 'done') {
        status = 'done';
        statusLabel = 'DONE';
      }
      members.push({
        id: paneKey,
        paneKey,
        slotTag: status === 'working' || status === 'needs-you' ? `▸ #${idx}` : `#${idx}`,
        cli: prof.cliKey,
        cliLabel: prof.label,
        model: entry?.model || prof.defaultModel,
        effort: entry?.effort || prof.effort,
        dots: prof.dots,
        branch: entry?.branch || 'layout-gugugaga',
        status,
        statusLabel,
        portrait: prof.portrait,
      });
      idx++;
    }
  }

  const worktreeTabs = (activeWorktreeId && unifiedTabs[activeWorktreeId]) || [];
  for (let i = 0; i < SHOWCASE_PARTY_FALLBACK.length; i++) {
    if (members.length >= 4) break;
    const preset = SHOWCASE_PARTY_FALLBACK[i];
    const boundTab = worktreeTabs[i];
    members.push({
      ...preset,
      id: boundTab ? `tab-${boundTab.id}` : `${preset.id}-${i}`,
      tabId: boundTab?.id || '',
      worktreeId: activeWorktreeId || '',
    });
  }

  return members.slice(0, 6);
}

function computeTierFromWidth(width) {
  if (width <= 96) return '64';
  if (width <= 155) return '140';
  if (width <= 240) return '196';
  return '320';
}

function setSidebarTierWidth(targetWidth) {
  try {
    const state = useAppStore?.getState?.();
    if (state?.setSidebarOpen) state.setSidebarOpen(true);
    if (state?.setSidebarWidth) state.setSidebarWidth(targetWidth);
  } catch {}
  const shell = document.querySelector('[data-sidebar-content-shell]');
  if (shell) {
    shell.style.width = `${targetWidth}px`;
    shell.setAttribute('data-gugu-tier', computeTierFromWidth(targetWidth));
  }
}

function mountSidebarPartyDock() {
  const shell = document.querySelector('[data-sidebar-content-shell]');
  if (!shell) return;

  const width = shell.offsetWidth || parseFloat(shell.style.width) || 260;
  const currentTier = computeTierFromWidth(width);
  if (shell.getAttribute('data-gugu-tier') !== currentTier) {
    shell.setAttribute('data-gugu-tier', currentTier);
  }

  let dock = shell.querySelector('.gugu-party-dock');
  if (!dock) {
    dock = document.createElement('section');
    dock.className = 'gugu-party-dock';
    dock.setAttribute('aria-label', 'GUGUGAGA Party Showcase');

    const bottomFooter = shell.querySelector('.mt-auto.shrink-0');
    if (bottomFooter && bottomFooter.parentElement === shell) {
      shell.insertBefore(dock, bottomFooter);
    } else {
      shell.appendChild(dock);
    }

    dock.addEventListener('click', (e) => {
      const tierBtn = e.target.closest('[data-set-tier]');
      if (tierBtn) {
        e.stopPropagation();
        const w = Number(tierBtn.getAttribute('data-set-tier'));
        if (w > 0) {
          userPinnedSidebarWidth = w;
          setSidebarTierWidth(w);
        }
        renderPartyDockContent(dock);
        return;
      }
      const card = e.target.closest('.gugu-party-item');
      if (card) {
        dock.querySelectorAll('.gugu-party-item').forEach((el) => el.classList.remove('is-selected'));
        card.classList.add('is-selected');
        const tabId = card.getAttribute('data-tab-id');
        const wtId = card.getAttribute('data-worktree-id');
        const state = useAppStore?.getState?.();
        if (tabId && wtId && state?.setActiveTab) {
          state.setActiveTab(wtId, tabId);
        }
      }
    });
  }

  renderPartyDockContent(dock);
}

function renderPartyDockContent(dock) {
  const shell = dock.closest('[data-sidebar-content-shell]');
  const tier = shell?.getAttribute('data-gugu-tier') || '320';
  const state = useAppStore?.getState?.();
  const members = collectLivePartyMembers(state);

  const sig = JSON.stringify({ tier, members: members.map((m) => [m.id, m.status, m.model, m.branch]) });
  if (dock.getAttribute('data-render-sig') === sig) return;
  dock.setAttribute('data-render-sig', sig);

  dock.innerHTML = `
    <div class="gugu-party-header">
      <div class="gugu-party-title">
        <span>Party</span>
        <span class="gugu-party-count">[${members.length}]</span>
      </div>
      <div class="gugu-tier-pills" title="4-Tier Adaptive Sidebar Shrink (320px / 196px / 140px / 64px)">
        <button type="button" class="gugu-tier-btn ${tier === '320' ? 'is-active' : ''}" data-set-tier="320">320</button>
        <button type="button" class="gugu-tier-btn ${tier === '196' ? 'is-active' : ''}" data-set-tier="196">196</button>
        <button type="button" class="gugu-tier-btn ${tier === '140' ? 'is-active' : ''}" data-set-tier="140">140</button>
        <button type="button" class="gugu-tier-btn ${tier === '64' ? 'is-active' : ''}" data-set-tier="64">64</button>
      </div>
    </div>
    <div class="gugu-party-list">
      ${members.map((m, i) => buildPartyCardHtml(m, i === 0)).join('')}
    </div>
  `;
}

function enhanceTerminalPanes() {
  const panes = document.querySelectorAll('.pane');
  const state = useAppStore?.getState?.();
  const activeWtId = state?.activeWorktreeId || '';
  let branchLabel = 'layout-gugugaga · master';
  if (activeWtId && state?.worktreesByRepo) {
    for (const list of Object.values(state.worktreesByRepo)) {
      const found = Array.isArray(list) && list.find((w) => w.id === activeWtId);
      if (found) {
        const name = found.displayName && found.displayName !== '~' ? found.displayName : 'layout-gugugaga';
        const br = found.branch || 'master';
        branchLabel = `${name} · ${br}`;
        break;
      }
    }
  }

  panes.forEach((pane, idx) => {
    const paneId = pane.dataset.paneId || String(121 + idx);
    const addrTag = `t${String(paneId).slice(-3).padStart(3, '1')}`;
    let deck = pane.querySelector(':scope > .gugu-pane-deck');
    if (!deck) {
      deck = document.createElement('div');
      deck.className = 'gugu-pane-deck';
      deck.innerHTML = `
        <div class="gugu-pane-topbar"></div>
        <div class="gugu-pane-left">
          <div class="gugu-pixel-grip" title="2x3 Pixel Movable Grip">
            <span></span><span></span>
            <span></span><span></span>
            <span></span><span></span>
          </div>
          <span class="gugu-pane-shell-name">
            <span class="gugu-pane-shell-prompt">&gt;_</span>
            <span>powershell</span>
          </span>
          <span class="gugu-pane-addr">${addrTag}</span>
          <span class="gugu-pane-branch">${branchLabel}</span>
        </div>
        <div class="gugu-pane-right">
          <span class="gugu-pane-status-chip">
            <span class="gugu-status-bars"><span></span><span></span><span></span></span>
            <span>WORKING</span>
          </span>
          <div class="gugu-pane-actions">
            <button type="button" class="gugu-pane-btn" data-pane-act="split-h" title="Split Right">◫</button>
            <button type="button" class="gugu-pane-btn" data-pane-act="split-v" title="Split Down">⬒</button>
            <button type="button" class="gugu-pane-btn" data-pane-act="zoom" title="Zoom Pane">⤢</button>
          </div>
        </div>
      `;
      pane.insertBefore(deck, pane.firstChild);

      deck.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pane-act]');
        if (!btn) return;
        e.stopPropagation();
        const act = btn.getAttribute('data-pane-act');
        if (act === 'split-h' || act === 'split-v') {
          const st = useAppStore?.getState?.();
          const wtId = st?.activeWorktreeId;
          const tabId = wtId && st?.activeTabIdByWorktree?.[wtId];
          const dir = act === 'split-h' ? 'vertical' : 'horizontal';
          if (typeof st?.splitTerminalPane === 'function' && wtId && tabId) {
            st.splitTerminalPane(wtId, tabId, pane.dataset.leafId, dir);
          } else if (typeof st?.splitPane === 'function') {
            st.splitPane(pane.dataset.leafId || pane.dataset.paneId, dir);
          } else {
            window.dispatchEvent(new KeyboardEvent('keydown', {
              key: act === 'split-h' ? 'd' : 'e',
              ctrlKey: true,
              shiftKey: true,
              bubbles: true,
            }));
          }
          return;
        }
        if (act === 'zoom') {
          pane.classList.toggle('gugu-pane-zoomed');
          if (pane.classList.contains('gugu-pane-zoomed')) {
            pane.style.position = 'fixed';
            pane.style.inset = '38px 8px 28px 8px';
            pane.style.zIndex = '900';
          } else {
            pane.style.position = '';
            pane.style.inset = '';
            pane.style.zIndex = '';
          }
          window.dispatchEvent(new Event('resize'));
        }
      });
    } else {
      const brEl = deck.querySelector('.gugu-pane-branch');
      if (brEl && brEl.textContent !== branchLabel) {
        brEl.textContent = branchLabel;
      }
    }
  });
}

let activeRightTab = 'changes';
let selectedChangeIdx = 0;

function showContextMenu(x, y) {
  document.querySelectorAll('.gugu-ctx-menu').forEach((m) => m.remove());
  const menu = document.createElement('div');
  menu.className = 'gugu-ctx-menu';
  menu.style.left = Math.min(x, window.innerWidth - 185) + 'px';
  menu.style.top = Math.min(y, window.innerHeight - 95) + 'px';
  menu.innerHTML = [
    '<div class="gugu-ctx-item" data-ctx-act="open"><span>Open in Editor</span><span style="color:#64748b;">Enter</span></div>',
    '<div class="gugu-ctx-item" data-ctx-act="diff"><span>Open Diff Tab</span><span style="color:#64748b;">Ctrl+D</span></div>',
    '<div class="gugu-ctx-item" data-ctx-act="reveal"><span>Reveal in Explorer</span><span style="color:#64748b;">Alt+R</span></div>',
  ].join('');
  menu.addEventListener('click', (e) => { e.stopPropagation(); menu.remove(); });
  document.body.appendChild(menu);
  setTimeout(() => window.addEventListener('click', () => menu.remove(), { once: true }), 10);
}

function renderRightDockHtml() {
  const isWrapped = document.body.getAttribute('data-gugu-soft-wrap') !== 'false';
  const selectedItem = GUGU_CHANGES_ITEMS[selectedChangeIdx] || GUGU_CHANGES_ITEMS[0];
  const navHtml = [
    '<div class="gugu-right-nav">',
    '<button type="button" class="gugu-right-tab ' + (activeRightTab === 'files' ? 'is-active' : '') + '" data-rtab="files"><span>📁</span><span>FILES</span></button>',
    '<button type="button" class="gugu-right-tab ' + (activeRightTab === 'changes' ? 'is-active' : '') + '" data-rtab="changes"><span>⑂</span><span>CHANGES</span></button>',
    '<button type="button" class="gugu-right-tab ' + (activeRightTab === 'inbox' ? 'is-active' : '') + '" data-rtab="inbox"><span>📥</span><span>INBOX</span></button>',
    '<button type="button" class="gugu-right-tab ' + (activeRightTab === 'deck' ? 'is-active' : '') + '" data-rtab="deck" title="Party Showcase & Shrink Cards"><span>✦</span><span>DECK</span></button>',
    '</div>',
  ].join('');

  if (activeRightTab === 'deck') {
    const allCardsHtml = FULL_SHOWCASE_DECK_CARDS.map((c, idx) => buildPartyCardHtml(c, idx === 0)).join('');
    return [
      navHtml,
      '<div class="gugu-right-toolbar"><span style="color:#cbd5e1;font-weight:800;">01 PARTY SHOWCASE <span style="color:#38bdf8;">[6]</span></span><span style="color:#64748b;">10 CLI × 8 MODELS</span></div>',
      '<div class="gugu-changes-list" style="padding:8px;display:flex;flex-direction:column;gap:8px;flex:1;">',
      allCardsHtml,
      '<div style="margin-top:4px;padding-top:6px;border-top:1px solid #1b2638;font-size:9.5px;color:#64748b;letter-spacing:0.05em;">02 ADAPTIVE SIDEBAR SHRINK (CLICK TO APPLY)</div>',
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">',
      '  <button type="button" class="gugu-pane-btn" data-set-tier-right="320" style="height:24px;color:#38bdf8;border-color:#38bdf8;">320 FULL</button>',
      '  <button type="button" class="gugu-pane-btn" data-set-tier-right="196" style="height:24px;">196 COMP</button>',
      '  <button type="button" class="gugu-pane-btn" data-set-tier-right="140" style="height:24px;">140 NARR</button>',
      '  <button type="button" class="gugu-pane-btn" data-set-tier-right="64" style="height:24px;">64 RAIL</button>',
      '</div>',
      '</div>',
    ].join('');
  }

  if (activeRightTab === 'files') {
    const rows = GUGU_FILES_TREE.map((item) => {
      const arrow = item.kind === 'dir' ? (item.open ? '▾' : '▸') : ' ';
      const icon = item.kind === 'dir' ? '▢' : '▤';
      const col = item.kind === 'dir' ? '#38bdf8' : '#94a3b8';
      return '<div class="gugu-file-tree-row" data-file-name="' + item.name + '"><span style="color:#64748b;width:10px;">' + arrow + '</span><span style="color:' + col + ';">' + icon + '</span><span>' + item.name + '</span></div>';
    }).join('');
    return navHtml + '<div class="gugu-right-toolbar"><span style="color:#94a3b8;font-weight:700;">FILES</span><span style="color:#64748b;">layout-gugugaga</span></div><div class="gugu-files-tree">' + rows + '</div>';
  }

  if (activeRightTab === 'inbox') {
    return navHtml + [
      '<div class="gugu-right-toolbar"><span style="color:#94a3b8;font-weight:700;">INBOX <span style="color:#38bdf8;">[3]</span></span><span style="color:#64748b;">PARTY ALERTS</span></div>',
      '<div class="gugu-changes-list" style="padding:8px;">',
      '<div style="border:1px solid #f59e0b;background:rgba(245,158,11,0.08);padding:8px;margin-bottom:8px;"><div style="color:#fde68a;font-size:10.5px;font-weight:700;">! CODEX (o3-mini) · NEEDS YOU</div><div style="color:#cbd5e1;font-size:10px;margin-top:4px;">Ready to apply 4-tier sidebar shrink rules in layout-gugugaga. Approve patch?</div></div>',
      '<div style="border:1px solid #38bdf8;background:rgba(56,189,248,0.08);padding:8px;margin-bottom:8px;"><div style="color:#bae6fd;font-size:10.5px;font-weight:700;">✦ CLAUDE (claude-opus-4-6) · WORKING</div><div style="color:#cbd5e1;font-size:10px;margin-top:4px;">Refactoring auth session handler in feat/auth-refactor...</div></div>',
      '<div style="border:1px solid #10b981;background:rgba(16,185,129,0.08);padding:8px;"><div style="color:#a7f3d0;font-size:10.5px;font-weight:700;">✓ OPENCODE (grok-4) · DONE</div><div style="color:#cbd5e1;font-size:10px;margin-top:4px;">Completed api-gateway rate limiter checks (+56 -14).</div></div>',
      '</div>',
    ].join('');
  }

  const changeRows = GUGU_CHANGES_ITEMS.map((item, idx) => {
    const sel = idx === selectedChangeIdx ? 'is-selected' : '';
    const counts = (item.add || item.del) ? (
      '<div class="gugu-change-counts">' +
      (item.add ? '<span class="gugu-diff-add">+' + item.add + '</span>' : '') +
      (item.del ? '<span class="gugu-diff-del">-' + item.del + '</span>' : '') +
      '</div>'
    ) : '';
    return '<div class="gugu-change-row ' + sel + '" data-change-idx="' + idx + '" data-file-name="' + item.dir + item.file + '"><div class="gugu-change-left"><span class="gugu-change-badge" data-kind="' + item.kind + '">' + item.kind + '</span><span class="gugu-change-path"><span class="gugu-change-dir">' + item.dir + '</span><span class="gugu-change-file">' + item.file + '</span></span></div>' + counts + '</div>';
  }).join('');

  const diffLines = selectedItem.diff.map((d) => {
    const safe = d.text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return '<div class="gugu-diff-line" data-type="' + d.type + '"><span class="gugu-diff-ln">' + d.ln + '</span><span class="gugu-diff-sign">' + d.sign + '</span><span class="gugu-diff-text">' + safe + '</span></div>';
  }).join('');

  return [
    navHtml,
    '<div class="gugu-right-toolbar"><div style="display:flex;align-items:center;gap:6px;"><span style="color:#cbd5e1;font-weight:800;">CHANGES</span><span style="color:#38bdf8;font-weight:700;">[' + GUGU_CHANGES_ITEMS.length + ']</span></div><div style="display:flex;align-items:center;gap:8px;"><button type="button" class="gugu-wrap-toggle" data-wrapped="' + isWrapped + '">WRAP</button><div class="gugu-diff-stats"><span class="gugu-diff-add">+448</span><span class="gugu-diff-del">-382</span></div></div></div>',
    '<div class="gugu-changes-list">' + changeRows + '</div>',
    '<div class="gugu-inline-diff"><div class="gugu-diff-hunk-bar"><span>' + selectedItem.hunk + '</span><span style="color:#38bdf8;">' + selectedItem.dir + selectedItem.file + '</span></div><div class="gugu-diff-code-scroll">' + diffLines + '</div></div>',
    '<div class="gugu-commit-bar"><input type="text" class="gugu-commit-input" placeholder="Commit message" /><button type="button" class="gugu-commit-btn">COMMIT</button></div>',
  ].join('');
}

function enhanceRightSidebarAndTopBar() {
  document.querySelectorAll('.gugu-top-badge').forEach((b) => b.remove());

  const rightHeaderDrag = document.querySelector('.right-sidebar-header-drag') || document.querySelector('.right-sidebar-header-no-drag');
  const rightRoot = rightHeaderDrag?.closest('.relative.flex-shrink-0.flex.flex-row');
  const rightAside = rightRoot?.querySelector('.scrollbar-sleek-parent');
  if (rightAside && !rightAside.querySelector('.gugu-right-dock')) {
    Array.from(rightAside.children).forEach((ch) => { ch.style.display = 'none'; });
    const dock = document.createElement('div');
    dock.className = 'gugu-right-dock';
    dock.innerHTML = renderRightDockHtml();
    dock.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-rtab]');
      if (tabBtn) {
        activeRightTab = tabBtn.getAttribute('data-rtab');
        dock.innerHTML = renderRightDockHtml();
        return;
      }
      const tierRightBtn = e.target.closest('[data-set-tier-right]');
      if (tierRightBtn) {
        const w = Number(tierRightBtn.getAttribute('data-set-tier-right'));
        if (w > 0) {
          userPinnedSidebarWidth = w;
          setSidebarTierWidth(w);
        }
        return;
      }
      const wrapBtn = e.target.closest('.gugu-wrap-toggle');
      if (wrapBtn) {
        const next = wrapBtn.getAttribute('data-wrapped') !== 'true';
        document.body.setAttribute('data-gugu-soft-wrap', String(next));
        dock.innerHTML = renderRightDockHtml();
        return;
      }
      const row = e.target.closest('[data-change-idx]');
      if (row) {
        selectedChangeIdx = Number(row.getAttribute('data-change-idx'));
        dock.innerHTML = renderRightDockHtml();
      }
    });
    dock.addEventListener('contextmenu', (e) => {
      const row = e.target.closest('[data-file-name]');
      if (row) {
        e.preventDefault();
        showContextMenu(e.clientX, e.clientY);
      }
    });
    rightAside.appendChild(dock);
  }

  // Decorate active workspace tabs with pixel avatar & WORKING badge like reference
  document.querySelectorAll('[role="tab"]').forEach((tab, idx) => {
    if (tab.querySelector('.gugu-tab-avatar')) return;
    const img = document.createElement('img');
    img.className = 'gugu-tab-avatar gugu-pixel-img';
    img.src = `${SPRITE_BASE}/${idx % 2 === 0 ? 'logo-gugugaga.png' : 'portrait-claude.png'}`;
    img.style.cssText = 'width:16px;height:16px;margin-right:5px;border:1px solid #38bdf8;background:#0b0f17;flex-shrink:0;';
    tab.insertBefore(img, tab.firstChild);
  });
}

function toggleShowcaseModal() {
  const cur = document.body.getAttribute('data-gugu-layout');
  const next = cur === 'focus-workspace' ? 'integrated-deck' : 'focus-workspace';
  document.body.setAttribute('data-gugu-layout', next);
  updateIntegratedDeckScale();
}

let userPinnedSidebarWidth = null;
let lastAdaptedViewportW = 0;

function updateIntegratedDeckScale() {
  const slot = document.getElementById('gugu-workspace-slot');
  const rootEl = document.getElementById('root');
  if (!slot || !rootEl) return;

  const mode = document.body.getAttribute('data-gugu-layout');
  if (mode === 'focus-workspace') {
    slot.style.setProperty('--gugu-root-scale', '1');
    slot.style.setProperty('--gugu-root-virtual-w', '100%');
    slot.style.setProperty('--gugu-root-virtual-h', '100%');
    return;
  }

  const rect = slot.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  // Ensure #root always has at least 1220px virtual width so Left Sidebar (260px) + Center Chat/Terminals (680px) + Right Changes Panel (280px) all fit side-by-side without any clipping!
  const minVirtualW = 1240;
  const scale = rect.width < minVirtualW ? Math.max(0.52, rect.width / minVirtualW) : 1;
  slot.style.setProperty('--gugu-root-scale', scale.toFixed(3));

  // Also dynamically scale right column 01/02 and bottom 03/04 if window is compact
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 800;
  const rightScale = Math.min(vw < 1600 ? Math.max(0.62, vw / 1620) : 1, vh < 1020 ? Math.max(0.62, vh / 1040) : 1);
  document.documentElement.style.setProperty('--gugu-right-scale', rightScale.toFixed(3));
}

function adaptLayoutToViewport() {
  const st = useAppStore?.getState?.();
  if (st) {
    if (!userPinnedSidebarWidth && st.setSidebarWidth && st.sidebarWidth !== 250) {
      st.setSidebarWidth(250);
    }
    if (st.setRightSidebarWidth && st.rightSidebarWidth !== 270) {
      st.setRightSidebarWidth(270);
    }
  }
  updateIntegratedDeckScale();
}

function mountIntegratedDeckPage() {
  if (document.querySelector('.gugu-master-header')) return;
  const rootEl = document.getElementById('root');
  if (!rootEl) return;

  document.body.setAttribute('data-gugu-layout', 'integrated-deck');

  const leftPartyCol = [FULL_SHOWCASE_DECK_CARDS[0], FULL_SHOWCASE_DECK_CARDS[2], FULL_SHOWCASE_DECK_CARDS[4]];
  const rightPartyCol = [FULL_SHOWCASE_DECK_CARDS[1], FULL_SHOWCASE_DECK_CARDS[3], FULL_SHOWCASE_DECK_CARDS[5]];
  const shrinkFullCards = SHRINK_DEMO_CARDS.map((c, i) => buildPartyCardHtml(c, i === 0)).join('');
  const shrinkCompactCards = SHRINK_DEMO_CARDS.map((c, i) => buildPartyCardHtml({ ...c, model: c.model.slice(0, 12) + '...' }, i === 0)).join('');
  const shrinkRailPenguins = SHRINK_DEMO_CARDS.map((c) => '<div class="gugu-rail-penguin-box"><img class="gugu-penguin-sprite gugu-pixel-img" src="' + resolvePenguinSprite(c.status) + '" alt="rail" /></div>').join('');
  const filesSubTree = GUGU_FILES_TREE.slice(0, 8).map((it) => '<div class="gugu-file-tree-row" style="padding:2px 8px;font-size:10px;"><span style="color:#64748b;">' + (it.kind === 'dir' ? (it.open ? '▾' : '▸') : ' ') + '</span><span style="color:' + (it.kind === 'dir' ? '#38bdf8' : '#94a3b8') + ';">' + (it.kind === 'dir' ? '▢' : '▤') + '</span><span>' + it.name + '</span></div>').join('');
  const changesSubList = GUGU_CHANGES_ITEMS.slice(0, 4).map((it, idx) => '<div class="gugu-change-row ' + (idx === 0 ? 'is-selected' : '') + '" style="padding:2px 8px;font-size:10px;"><div class="gugu-change-left"><span class="gugu-change-badge" data-kind="' + it.kind + '">' + it.kind + '</span><span class="gugu-change-path"><span class="gugu-change-dir">' + it.dir + '</span><span class="gugu-change-file">' + it.file + '</span></span></div><div class="gugu-change-counts"><span class="gugu-diff-add">+' + it.add + '</span><span class="gugu-diff-del">-' + it.del + '</span></div></div>').join('');

  const header = document.createElement('header');
  header.className = 'gugu-master-header';
  header.innerHTML = [
    '<div class="gugu-deck-brand">',
    '  <img class="gugu-deck-avatar gugu-pixel-img" src="' + SPRITE_BASE + '/logo-gugugaga.png" alt="GUGUGAGA" />',
    '  <div>',
    '    <div class="gugu-deck-title-main">GUGUGAGA</div>',
    '    <div class="gugu-deck-title-sub">OBSIDIAN PIXEL DECK · MULTI-AGENT WORKSPACE FOR ORCA</div>',
    '  </div>',
    '</div>',
    '<div class="gugu-deck-chips">',
    '  <span class="gugu-deck-chip" style="--chip-color:#38bdf8;">10 CLI × 8 MODELS</span>',
    '  <span class="gugu-deck-chip" style="--chip-color:#10b981;">4-TIER SHRINK</span>',
    '  <span class="gugu-deck-chip" style="--chip-color:#38bdf8;">28PX PANE DECK</span>',
    '  <span class="gugu-deck-chip" style="--chip-color:#f59e0b;">FILES · CHANGES · INBOX</span>',
    '  <button type="button" class="gugu-pane-btn" data-toggle-focus style="height:24px;padding:0 8px;color:#38bdf8;border-color:#38bdf8;" title="Toggle Fullscreen 00 Workspace (Ctrl+Shift+G)">⤢ EXPAND 00</button>',
    '</div>',
  ].join('');

  const grid = document.createElement('div');
  grid.className = 'gugu-master-grid';
  grid.innerHTML = [
    '<div class="gugu-master-left-col">',
    '  <section class="gugu-bento-panel gugu-bento-00" style="--panel-accent:#38bdf8;">',
    '    <div class="gugu-bento-head">',
    '      <div class="gugu-bento-head-left"><span class="gugu-bento-num">00</span><span class="gugu-bento-title">OBSIDIAN WORKSPACE</span></div>',
    '      <span class="gugu-bento-meta">320PX · SPLIT PANE · CHANGES</span>',
    '    </div>',
    '    <div class="gugu-workspace-host" id="gugu-workspace-slot"></div>',
    '  </section>',
    '  <div class="gugu-master-bottom-row">',
    '    <section class="gugu-bento-panel" style="--panel-accent:#38bdf8;">',
    '      <div class="gugu-bento-head">',
    '        <div class="gugu-bento-head-left"><span class="gugu-bento-num">03</span><span class="gugu-bento-title">28PX SPLIT PANE DECK</span></div>',
    '        <span class="gugu-bento-meta">GUGUGAGA-PANE</span>',
    '      </div>',
    '      <div class="gugu-bento-body gugu-bento-right-scale" style="justify-content:space-between;overflow:hidden;">',
    '        <div style="display:flex;flex-direction:column;gap:5px;">',
    '          <div style="position:relative;height:26px;background:#0b0f17;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:space-between;padding:0 8px;">',
    '            <div class="gugu-pane-topbar"></div>',
    '            <div class="gugu-pane-left"><div class="gugu-pixel-grip"><span></span><span></span><span></span><span></span><span></span><span></span></div><span style="color:#38bdf8;font-weight:800;font-size:10px;">A AGY</span><span class="gugu-pane-addr">t125</span><span class="gugu-pane-branch">layout-gugugaga · master</span></div>',
    '            <span class="gugu-pane-status-chip"><span class="gugu-status-bars"><span></span><span></span><span></span></span>WORKING</span>',
    '          </div>',
    '          <div style="position:relative;height:26px;background:#0a0d14;border:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;padding:0 8px;">',
    '            <div class="gugu-pane-left"><div class="gugu-pixel-grip"><span></span><span></span><span></span><span></span><span></span><span></span></div><span style="color:#64748b;font-weight:800;font-size:10px;">A AGY</span><span class="gugu-pane-addr" style="border-color:#263244;color:#64748b;">t126</span><span class="gugu-pane-branch">layout-gugugaga · master</span></div>',
    '            <span style="font-size:9px;color:#64748b;border:1px solid #263244;padding:1px 6px;">• IDLE</span>',
    '          </div>',
    '          <div style="position:relative;height:26px;background:#0b0f17;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:space-between;padding:0 8px;">',
    '            <div class="gugu-pane-topbar"></div>',
    '            <div class="gugu-pane-left"><div class="gugu-pixel-grip"><span></span><span></span><span></span><span></span><span></span><span></span></div><span class="gugu-pane-shell-name" style="font-size:10px;"><span class="gugu-pane-shell-prompt">&gt;_</span>powershell</span><span class="gugu-pane-addr">t121</span><span class="gugu-pane-branch">layout-gugugaga · master</span></div>',
    '            <span class="gugu-pane-btn">⤢</span>',
    '          </div>',
    '        </div>',
    '        <div style="font-size:10px;color:#94a3b8;line-height:1.55;">',
    '          • 2px CLI / Pulsing Blocked Top Bar + 2×2 Focus Studs<br/>',
    '          • Terminal Address Tag (t125) · Branch · Scroll ↓N Chip<br/>',
    '          • 2×3 Pixel Movable Grip · Hover Split / Zoom / Close',
    '        </div>',
    '      </div>',
    '    </section>',
    '    <section class="gugu-bento-panel" style="--panel-accent:#f59e0b;">',
    '      <div class="gugu-bento-head">',
    '        <div class="gugu-bento-head-left"><span class="gugu-bento-num" style="--panel-accent:#f59e0b;">04</span><span class="gugu-bento-title">FILES · CHANGES · INBOX</span></div>',
    '        <span class="gugu-bento-meta">GUGUGAGA-FILES</span>',
    '      </div>',
    '      <div class="gugu-bento-body gugu-bento-right-scale" style="justify-content:space-between;overflow:hidden;">',
    '        <div style="display:grid;grid-template-columns:0.85fr 1.15fr;gap:8px;flex:1;min-height:0;">',
    '          <div style="background:#06080c;border:1px solid #1b2638;display:flex;flex-direction:column;overflow:hidden;">',
    '            <div class="gugu-right-toolbar" style="padding:3px 8px;"><span style="color:#94a3b8;font-weight:700;">FILES</span><span style="color:#64748b;">layout-gugugaga</span></div>',
    '            <div style="padding:2px 0;overflow:auto;">' + filesSubTree + '</div>',
    '          </div>',
    '          <div style="background:#06080c;border:1px solid #1b2638;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">',
    '            <div style="overflow:auto;">',
    '              <div class="gugu-right-toolbar" style="padding:3px 8px;"><span style="color:#cbd5e1;font-weight:800;">CHANGES <span style="color:#38bdf8;">[14]</span></span><div style="display:flex;gap:5px;align-items:center;"><span class="gugu-wrap-toggle">WRAP</span><span class="gugu-diff-add">+448</span><span class="gugu-diff-del">-382</span></div></div>',
    '              ' + changesSubList,
    '              <div style="background:rgba(16,185,129,0.12);border-top:1px solid #162032;padding:4px 8px;color:#a7f3d0;font-size:9px;line-height:1.4;">unified Party showcase cards across 10 CLI frame skins × 8 model portraits + 3-state penguin sprites, a custom 28px split-pane header (gugugaga-pane).</div>',
    '            </div>',
    '            <div class="gugu-commit-bar" style="padding:3px 6px;"><input type="text" class="gugu-commit-input" placeholder="Commit message" style="height:18px;font-size:9px;" /><button type="button" class="gugu-commit-btn" style="height:18px;font-size:8.5px;">COMMIT</button></div>',
    '          </div>',
    '        </div>',
    '        <div style="font-size:9.5px;color:#94a3b8;letter-spacing:0.05em;">SOFT-WRAP · DIFF WRAP TOGGLE · RIGHT-CLICK OPEN &amp; REVEAL</div>',
    '      </div>',
    '    </section>',
    '  </div>',
    '</div>',
    '<div class="gugu-master-right-col">',
    '  <section class="gugu-bento-panel" style="--panel-accent:#38bdf8;">',
    '    <div class="gugu-bento-head">',
    '      <div class="gugu-bento-head-left"><span class="gugu-bento-num">01</span><span class="gugu-bento-title">PARTY SHOWCASE CARDS</span></div>',
    '      <span class="gugu-bento-meta">10 CLI × 8 MODELS</span>',
    '    </div>',
    '    <div class="gugu-bento-body gugu-bento-right-scale" style="justify-content:space-between;overflow:hidden;">',
    '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">',
    '        <div style="display:flex;flex-direction:column;gap:8px;">',
    '          <div style="font-size:10.5px;color:#cbd5e1;font-weight:700;">Party <span class="gugu-party-count">[3]</span></div>',
    '          ' + leftPartyCol.map((c, idx) => buildPartyCardHtml(c, idx === 1)).join(''),
    '        </div>',
    '        <div style="display:flex;flex-direction:column;gap:8px;">',
    '          <div style="font-size:10.5px;color:#cbd5e1;font-weight:700;">Party <span class="gugu-party-count">[3]</span></div>',
    '          ' + rightPartyCol.map((c, idx) => buildPartyCardHtml(c, idx === 1)).join(''),
    '        </div>',
    '      </div>',
    '      <div style="font-size:9.5px;color:#64748b;letter-spacing:0.06em;padding-top:4px;border-top:1px solid #151e2c;">CLAUDE · CODEX · OPENCODE · GEMINI · QWEN · KIMI · AGY · PI · HERMES</div>',
    '    </div>',
    '  </section>',
    '  <section class="gugu-bento-panel" style="--panel-accent:#10b981;">',
    '    <div class="gugu-bento-head">',
    '      <div class="gugu-bento-head-left"><span class="gugu-bento-num" style="--panel-accent:#10b981;">02</span><span class="gugu-bento-title">ADAPTIVE SIDEBAR SHRINK</span></div>',
    '      <span class="gugu-bento-meta">320 → 196 → 140</span>',
    '    </div>',
    '    <div class="gugu-bento-body gugu-bento-right-scale" style="overflow:hidden;">',
    '      <div class="gugu-shrink-visualizer" style="flex:1;">',
    '        <div class="gugu-shrink-col is-active" data-apply-width="320">',
    '          <div class="gugu-shrink-stage" data-preview-tier="320">' + shrinkFullCards + '</div>',
    '          <div class="gugu-shrink-caption">320PX FULL</div>',
    '        </div>',
    '        <div class="gugu-shrink-col" data-apply-width="196">',
    '          <div class="gugu-shrink-stage" data-preview-tier="196">' + shrinkCompactCards + '</div>',
    '          <div class="gugu-shrink-caption">196PX LAYOUT...</div>',
    '        </div>',
    '        <div class="gugu-shrink-col" data-apply-width="140">',
    '          <div class="gugu-shrink-stage" data-preview-tier="140">' + shrinkRailPenguins + '</div>',
    '          <div class="gugu-shrink-caption">140PX RAIL</div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '  </section>',
    '</div>',
  ].join('');

  document.body.insertBefore(header, rootEl);
  document.body.insertBefore(grid, rootEl);
  const slot = document.getElementById('gugu-workspace-slot');
  slot.appendChild(rootEl);

  const ro = new ResizeObserver(() => {
    requestAnimationFrame(updateIntegratedDeckScale);
  });
  ro.observe(slot);
  updateIntegratedDeckScale();

  header.querySelector('[data-toggle-focus]')?.addEventListener('click', () => {
    toggleShowcaseModal();
  });

  grid.addEventListener('click', (e) => {
    const col = e.target.closest('[data-apply-width]');
    if (col) {
      grid.querySelectorAll('.gugu-shrink-col').forEach((c) => c.classList.remove('is-active'));
      col.classList.add('is-active');
      const w = Number(col.getAttribute('data-apply-width'));
      if (w > 0) setSidebarTierWidth(w);
    }
  });

  setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
}

let startupTipDismissed = false;
function syncAllGugugagaSurfaces() {
  mountIntegratedDeckPage();
  // Only dismiss the first-run dictation tip once on startup, never user-opened dialogs
  if (!startupTipDismissed) {
    document.querySelectorAll('[role="dialog"]').forEach((dlg) => {
      const txt = dlg.textContent || '';
      if (txt.includes('在任意窗格中听写') || txt.includes('Dictate')) {
        const closeBtn = dlg.querySelector('button[aria-label="Close"], button:has(svg.lucide-x)');
        if (closeBtn) {
          try { closeBtn.click(); startupTipDismissed = true; } catch {}
        }
      }
    });
  }
  adaptLayoutToViewport();
  mountSidebarPartyDock();
  enhanceTerminalPanes();
  enhanceRightSidebarAndTopBar();
}

function initGugugagaMod() {
  document.title = 'Orca · GUGUGAGA';
  document.documentElement.classList.add('dark');
  document.body.setAttribute('data-gugu-theme', 'obsidian-pixel-deck');
  document.body.setAttribute('data-gugu-soft-wrap', 'true');

  try {
    const st = useAppStore?.getState?.();
    if (st?.updateSettings) {
      const cur = st.settings || {};
      if (cur.theme !== 'dark' || cur.terminalColorOverridesDark?.background !== '#07090d') {
        st.updateSettings({
          theme: 'dark',
          terminalUseSeparateLightTheme: false,
          terminalThemeDark: 'Ghostty Default Style Dark',
          terminalDividerColorDark: '#1e2d42',
          terminalColorOverrides: {
            background: '#07090d',
            foreground: '#e2e8f0',
            cursor: '#38bdf8',
            selectionBackground: '#16304b',
          },
        });
      }
    }
    if (st && st.sidebarWidth < 320 && st.setSidebarWidth) {
      st.setSidebarWidth(240);
    }
    if (st && !st.rightSidebarOpen && st.toggleRightSidebar) {
      st.toggleRightSidebar();
    }
    useAppStore?.subscribe?.(() => {
      requestAnimationFrame(syncAllGugugagaSurfaces);
    });
  } catch {}

  const observer = new MutationObserver(() => {
    requestAnimationFrame(syncAllGugugagaSurfaces);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  window.addEventListener('resize', () => {
    requestAnimationFrame(syncAllGugugagaSurfaces);
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'g') {
      e.preventDefault();
      toggleShowcaseModal();
    }
  });

  syncAllGugugagaSurfaces();
  setTimeout(syncAllGugugagaSurfaces, 500);
  setTimeout(syncAllGugugagaSurfaces, 1500);
  if (window.localStorage.getItem('gugu_show_deck_once') === '1') {
    window.localStorage.removeItem('gugu_show_deck_once');
    setTimeout(() => toggleShowcaseModal(), 800);
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initGugugagaMod);
} else {
  initGugugagaMod();
}
