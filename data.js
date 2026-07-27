<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#0a130f">
<title>16-0 Cricket Draft</title>
<meta name="description" content="Draft the ultimate franchise T20 XI and chase an unbeaten 16-0 season.">

<!-- Fonts: Oswald for headings/scoreboard feel, Inter for body, Space Mono for stats -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">

<link rel="stylesheet" href="style.css">
</head>
<body>

<div class="topbar">
  <div class="logo"><b>16-0</b> Cricket Draft</div>
</div>

<!-- ==================== HOME SCREEN ==================== -->
<section id="screen-home" class="screen active">
  <div class="hero">
    <span class="badge">Franchise Draft Game</span>
    <h1>16-0<span>CRICKET DRAFT</span></h1>
    <p class="tagline">Spin random franchises. Draft one legend from each. Build an XI good enough to go unbeaten across 16 matches.</p>
  </div>
  <div class="home-actions">
    <button id="btn-start-draft" class="btn btn-primary">Start Draft</button>
    <button id="btn-challenges" class="btn btn-outline">Challenge Modes</button>
    <button id="btn-records" class="btn btn-outline">Records</button>
  </div>
</section>

<!-- ==================== CHALLENGE MODE SELECT ==================== -->
<section id="screen-challenges" class="screen">
  <h2 class="section-title">Choose a Challenge</h2>
  <div id="challenge-list"><!-- filled by script.js --></div>
</section>

<!-- ==================== DRAFT SCREEN ==================== -->
<section id="screen-draft" class="screen">
  <div class="draft-header">
    <span id="draft-mode-label" class="pill">Normal Draft</span>
    <span id="draft-difficulty-label" class="pill">Difficulty: Medium</span>
  </div>
  <div class="progress-track"><div id="draft-progress-fill" class="progress-fill" style="width:0%"></div></div>
  <div id="draft-progress-text">XI: 0/11   Subs: 0/4   Franchises left: 56</div>

  <div class="spin-wheel-wrap"><div id="spin-wheel"></div></div>
  <button id="btn-spin" class="btn btn-primary">Spin</button>

  <div id="spin-result" style="margin-top:16px;"></div>
  <div id="player-options"></div>

  <h3 class="section-title" style="font-size:1.05rem;">Your Squad So Far</h3>
  <ul id="current-xi-list"></ul>

  <button id="btn-finish-draft" class="btn btn-primary" style="margin-top:18px;" disabled>Need 11 more</button>
</section>

<!-- ==================== SQUAD SCREEN ==================== -->
<section id="screen-squad" class="screen">
  <div id="squad-empty" class="card-block" style="text-align:center; display:none;">
    <p class="hint">No XI built yet. Start a draft to see your squad here.</p>
  </div>

  <span id="squad-mode-label" class="pill">Normal Draft</span>
  <h2 class="section-title">Squad Overview</h2>

  <div class="ratings-grid">
    <div class="rating-box"><div id="rating-overall" class="num">0</div><div class="lbl">Overall</div></div>
    <div class="rating-box"><div id="rating-bat" class="num">0</div><div class="lbl">Batting</div></div>
    <div class="rating-box"><div id="rating-bowl" class="num">0</div><div class="lbl">Bowling</div></div>
    <div class="rating-box"><div id="rating-balance" class="num">0</div><div class="lbl">Balance</div></div>
  </div>

  <h3 class="section-title" style="font-size:1.05rem;">Batting Order</h3>
  <ul id="squad-batting-order"></ul>

  <h3 class="section-title" style="font-size:1.05rem;">Bowling Options</h3>
  <ul id="squad-bowling-options"></ul>

  <div id="squad-subs-wrap" style="display:none;">
    <h3 class="section-title" style="font-size:1.05rem;">Substitutes</h3>
    <ul id="squad-subs"></ul>
  </div>

  <div class="squad-actions">
    <button id="btn-simulate" class="btn btn-primary">Simulate 16 Matches</button>
    <button id="btn-share" class="btn btn-outline">Share Squad</button>
    <button id="btn-new-draft" class="btn btn-outline">Start New Draft</button>
  </div>
</section>

<!-- ==================== SIMULATOR SCREEN ==================== -->
<section id="screen-simulator" class="screen">
  <h2 class="section-title">Season Simulation</h2>
  <div id="sim-banner" class="sim-banner">Run the simulator from your Squad screen.</div>

  <h3 class="section-title" style="font-size:1.05rem;">Match Log</h3>
  <ul id="sim-match-log"></ul>

  <h3 class="section-title" style="font-size:1.05rem;">Season Caps</h3>
  <div class="caps-row">
    <div id="sim-cap-runs">🧢 Most Runs: -</div>
    <div id="sim-cap-wkts">🧢 Most Wickets: -</div>
  </div>

  <h3 class="section-title" style="font-size:1.05rem;">Player Season Stats</h3>
  <table class="stats-table">
    <thead><tr><th>Player</th><th>Role</th><th>Runs</th><th>Wkts</th></tr></thead>
    <tbody id="sim-stats-body"></tbody>
  </table>

  <button id="btn-sim-share" class="btn btn-outline">Share Result</button>
</section>

<!-- ==================== RECORDS SCREEN ==================== -->
<section id="screen-records" class="screen">
  <h2 class="section-title">Session Records</h2>
  <p class="hint" style="text-align:left; padding-left:0;">Records reset when you close or reload this page — no accounts, nothing saved.</p>
  <ul id="records-list" style="margin-top:14px;"></ul>
  <div id="best-xi-box"></div>
</section>

<!-- ==================== BOTTOM NAV ==================== -->
<nav class="bottomnav">
  <button class="navbtn active" data-screen="screen-home"><span class="ico">🏠</span>Home</button>
  <button class="navbtn" data-screen="screen-challenges"><span class="ico">🎡</span>Draft</button>
  <button class="navbtn" data-screen="screen-squad"><span class="ico">📋</span>Squad</button>
  <button class="navbtn" data-screen="screen-records"><span class="ico">🏆</span>Records</button>
</nav>

<div id="toast"></div>

<script src="data.js"></script>
<script src="script.js"></script>
</body>
</html>