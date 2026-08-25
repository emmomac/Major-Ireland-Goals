(function () {
  const grid = document.getElementById("goal-grid");
  const nav = document.getElementById("tournament-nav");
  const countEl = document.getElementById("goal-count");

  const tournaments = [...new Set(GOALS.map(g => g.tournament))];

  // Build filter pills
  tournaments.forEach(t => {
    const btn = document.createElement("button");
    btn.className = "nav-pill";
    btn.dataset.filter = t;
    btn.textContent = t;
    nav.appendChild(btn);
  });

  function cardHTML(goal, index) {
    const watchHref = goal.watchUrl
      ? goal.watchUrl
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(goal.watchQuery || goal.scorer + " " + goal.opponent)}`;

    return `
      <article class="stub" data-tournament="${goal.tournament}" style="--i:${index}">
        <div class="stub-main">
          <p class="stub-tournament">${goal.tournament}</p>
          <h3 class="stub-scorer">${goal.scorer}</h3>
          <p class="stub-vs">v ${goal.opponent} <span class="stub-minute">${goal.minute}′</span></p>
          <p class="stub-result">${goal.result}</p>
          <div class="stub-meta">
            <span>${goal.date}</span>
            <span>${goal.venue}</span>
            <span>Att. ${goal.attendance}</span>
          </div>
        </div>
        <div class="stub-perf" aria-hidden="true"></div>
        <div class="stub-side">
          <a class="stub-watch" href="${watchHref}" target="_blank" rel="noopener">
            Watch
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </article>
    `;
  }

  function render(filter) {
    const items = filter === "all" ? GOALS : GOALS.filter(g => g.tournament === filter);
    grid.innerHTML = items.map((g, i) => cardHTML(g, i)).join("");
    countEl.textContent = items.length;
  }

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-pill");
    if (!btn) return;
    nav.querySelectorAll(".nav-pill").forEach(p => p.classList.remove("is-active"));
    btn.classList.add("is-active");
    render(btn.dataset.filter);
  });

  render("all");
})();
