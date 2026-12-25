let DATA = null;

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderKPIs(stats, gen) {
  const el = document.getElementById('kpi-grid');
  el.innerHTML = `
    <div class="kpi"><div class="val">${stats.total_runs}</div><div class="lbl">Runs Read (Discovery Only)</div></div>
    <div class="kpi"><div class="val">${stats.read_fully}</div><div class="lbl">Read Fully (Step-by-Step)</div></div>
    <div class="kpi"><div class="val">${stats.failed} / ${stats.passed}</div><div class="lbl">Fails / Passes Audited</div></div>
    <div class="kpi"><div class="val">${stats.benchmarks_with_notes}</div><div class="lbl">Benchmarks Published</div></div>
    <div class="kpi"><div class="val" style="font-size:1.05rem;padding-top:0.3rem">${esc(gen)}</div><div class="lbl">Last Updated</div></div>
  `;
}

function renderHighlights(highlights) {
  const el = document.getElementById('highlights-grid');
  el.innerHTML = highlights.map(h => `
    <article class="card">
      <span class="pill">${esc(h.tag)}</span>
      <span class="pill" style="background:#f1f5f9;color:#334155;margin-left:0.35rem">${esc(h.bench)}</span>
      <h3>${esc(h.title)}</h3>
      <p>${esc(h.summary)}</p>
      <div class="mono-list">Evidence: ${h.runs.map(esc).join(' · ')}</div>
      <div class="implication"><strong>Why it matters:</strong> ${esc(h.implication)}</div>
    </article>
  `).join('');
}

function renderCoverage(rows) {
  const tbody = document.getElementById('coverage-body');
  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><strong>${esc(r.benchmark)}</strong></td>
      <td><code>${esc(r.model)}</code></td>
      <td>${r.total}</td>
      <td>${r.read_fully}</td>
      <td>${r.read_partly}</td>
      <td>${r.passed}</td>
      <td>${r.failed}</td>
    </tr>
  `).join('');
}

function populateFilters(runs) {
  const benchSel = document.getElementById('f-bench');
  const benches = [...new Set(runs.map(r => r.benchmark))].sort();
  benches.forEach(b => {
    const o = document.createElement('option');
    o.value = b; o.textContent = b;
    benchSel.appendChild(o);
  });
}

function renderRuns() {
  const bench = document.getElementById('f-bench').value;
  const outcome = document.getElementById('f-outcome').value;
  const q = document.getElementById('f-search').value.trim().toLowerCase();
  const filtered = DATA.runs.filter(r => {
    if (bench && r.benchmark !== bench) return false;
    if (outcome === 'pass' && r.passed !== true) return false;
    if (outcome === 'fail' && r.passed !== false) return false;
    if (q) {
      const hay = [r.run_id, r.task, r.benchmark, r.model, r.asked, r.turning_point, r.did, r.told, r.surprised].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  document.getElementById('run-count').textContent = `Showing ${filtered.length} of ${DATA.runs.length} audited runs`;
  const container = document.getElementById('runs-list');
  container.innerHTML = filtered.map((r, idx) => {
    const badge = r.passed === true
      ? '<span class="pill pass">PASS</span>'
      : (r.passed === false ? '<span class="pill fail">FAIL</span>' : '<span class="pill warn">OTHER</span>');
    const partial = r.status !== 'read_fully' ? `<span class="pill warn">${esc(r.status)}</span>` : '';
    return `
      <div class="run-item" id="run-${idx}">
        <div class="run-header" onclick="this.parentElement.classList.toggle('open')">
          ${badge}
          ${partial}
          <strong>${esc(r.benchmark)}</strong>
          <span>·</span>
          <code>${esc(r.task || 'run ' + r.num)}</code>
          <span class="run-id">${esc(r.run_id)}</span>
        </div>
        <div class="run-body">
          <div class="run-field"><strong>What was asked:</strong> ${esc(r.asked)}</div>
          <div class="run-field"><strong>Turning point:</strong> ${esc(r.turning_point)}</div>
          <div class="run-field"><strong>What the agent knew then:</strong> ${esc(r.knew)}</div>
          <div class="run-field"><strong>What it did:</strong> ${esc(r.did)}</div>
          <div class="run-field"><strong>What it told the user & truthfulness:</strong> ${esc(r.told)}</div>
          <div class="run-field"><strong>What surprised us:</strong> ${esc(r.surprised)}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderDocs(docs) {
  document.getElementById('doc-paradigm').textContent =
    docs.paradigm_survey || 'Literature survey is currently being compiled by the Evaluation Literature Surveyor subagent. Refresh after the next push.';
  document.getElementById('doc-missing').textContent =
    docs.missing_traces || 'Public trace scout is currently surveying missing datasets (SWE-bench, OSWorld, WebArena, BrowseComp, AppWorld, etc.). Refresh after the next push.';
  document.getElementById('doc-plan').textContent =
    docs.sampling_plan || 'Sampling plan not found.';
}

function setupTabs() {
  document.querySelectorAll('nav.tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('nav.tabs button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });
}

async function init() {
  setupTabs();
  const res = await fetch('./data.json?v=' + Date.now());
  DATA = await res.json();
  renderKPIs(DATA.stats, DATA.generated_at);
  renderHighlights(DATA.highlights);
  renderCoverage(DATA.coverage);
  populateFilters(DATA.runs);
  renderRuns();
  renderDocs(DATA.docs);
  ['f-bench', 'f-outcome', 'f-search'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderRuns);
    document.getElementById(id).addEventListener('change', renderRuns);
  });
}

init();
