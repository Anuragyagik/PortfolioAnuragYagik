// ---------- Render dynamic sections from data.js ----------

function renderStrip(){
  const track = document.getElementById('stripTrack');
  const makeSet = () => STRIP_ITEMS.map(item =>
    `<span class="strip-item">${item}<span class="sep">/</span></span>`
  ).join('');
  track.innerHTML = makeSet() + makeSet();
}

function renderTlStack(){
  document.getElementById('tlStack').innerHTML = TL_STACK.map(t => `<span class="tag">${t}</span>`).join('');
}

function renderSkills(){
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = SKILLS.map(s => `
    <div class="skill-card reveal">
      <div class="sk-icon">${s.icon}</div>
      <h4>${s.title}</h4>
      <div class="tag-row">${s.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
    </div>
  `).join('');
}

function renderProjects(){
  const grid = document.getElementById('projGrid');
  grid.innerHTML = PROJECTS.map(p => `
    <div class="proj-card reveal">
      <div class="proj-top">
        <div class="proj-kicker">
          <span class="mono">PROJECT</span>
          <a class="proj-link-icon" href="https://${p.link}" target="_blank" rel="noopener" aria-label="Open repository">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>
          </a>
        </div>
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
      </div>
      <div class="proj-divider"></div>
      <div class="proj-body">
        <div class="proj-impact">
          ${p.impact.map(i=>`<div><div class="v">${i.v}</div><div class="l">${i.l}</div></div>`).join('')}
        </div>
        <div class="tag-row">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

function renderEducation(){
  document.getElementById('eduList').innerHTML = EDUCATION.map(e => `
    <div class="edu-card reveal">
      <div class="edu-icon">${e.icon}</div>
      <div>
        <h4>${e.title}</h4>
        <div class="edu-meta mono">${e.meta}</div>
        <div class="edu-detail">${e.detail}</div>
      </div>
    </div>
  `).join('');
}

function renderCerts(){
  document.getElementById('certList').innerHTML = CERTS.map(c => `
    <div class="cert-card reveal">
      <div class="cert-badge">${c.icon}</div>
      <div>
        <h4>${c.title}</h4>
        <div class="c-meta">${c.meta}</div>
        <div class="c-detail">${c.detail}</div>
      </div>
    </div>
  `).join('');
}

function renderAchievements(){
  document.getElementById('achGrid').innerHTML = ACHIEVEMENTS.map(a => `
    <div class="ach-card reveal">
      <div class="a-val">${a.val}</div>
      <div class="a-label">${a.label}</div>
    </div>
  `).join('');
}

// ---------- Theme ----------
function initTheme(){
  const saved = localStorageSafeGet('ay-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'dark'); // default dark regardless, per design intent
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorageSafeSet('ay-theme', next);
  });
}
// Artifacts disallow localStorage; this is a standalone site so guard safely.
function localStorageSafeGet(k){ try { return window.localStorage.getItem(k); } catch(e){ return null; } }
function localStorageSafeSet(k,v){ try { window.localStorage.setItem(k,v); } catch(e){} }

// ---------- Mobile menu ----------
function initMobileMenu(){
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

// ---------- Scroll progress + reveal ----------
function initScroll(){
  const bar = document.getElementById('scrollBar');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = pct + '%';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('in');
        if(e.target.classList.contains('about-card')){
          e.target.querySelectorAll('.bar-fill').forEach(b => {
            b.style.width = b.dataset.pct + '%';
          });
        }
      }
    });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initToTop(){
  document.getElementById('toTop').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderStrip();
  renderTlStack();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCerts();
  renderAchievements();
  initTheme();
  initMobileMenu();
  initToTop();
  // slight delay so dynamically injected .reveal nodes exist before observing
  requestAnimationFrame(initScroll);
});
