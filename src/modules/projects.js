import { projects } from '../data/projects.js'

const TRANSIT_SVG = `
  <svg class="transit-map" viewBox="0 0 340 220" aria-hidden="true">
    <path class="route" d="M 20 180 C 80 170, 100 120, 160 110 S 240 60, 310 40" />
    <path class="route route-alt" d="M 40 40 C 90 90, 180 80, 220 150 S 290 190, 320 180" />
    <circle class="stop" cx="20" cy="180" r="5" />
    <circle class="stop" cx="160" cy="110" r="6" />
    <circle class="stop" cx="310" cy="40" r="5" />
    <circle class="stop" cx="40" cy="40" r="5" />
    <circle class="stop" cx="220" cy="150" r="6" />
    <rect class="bus" x="150" y="100" width="20" height="12" rx="3" />
    <rect class="bus bus-alt" x="212" y="142" width="18" height="11" rx="3" />
  </svg>`

function linkHtml(link, idx, proj, t) {
  const label = t(link.key)
  const isCode = link.key === 'projects.code'
  return `
    <a class="btn ${idx === 0 ? 'btn-filled' : 'btn-outlined'} sl ripple" href="${link.href}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${proj.title}">
      ${isCode ? '<span class="ms" aria-hidden="true">code</span>' : ''}
      <span>${label}</span>
      ${isCode ? '' : '<span class="ms" aria-hidden="true">arrow_outward</span>'}
    </a>`
}

export function renderProjects(lang, t) {
  return projects
    .map(
      (proj, idx) => `
  <article class="card project-card ${proj.tone} is-visible" id="project-${proj.id}" style="--span:${proj.span}; --span-md:6; --i:${idx}">
    ${proj.isTransit ? TRANSIT_SVG : ''}
    <div class="project-content">
      <div class="project-top">
        <div class="project-icon"><span class="ms" aria-hidden="true">${proj.icon}</span></div>
        <span class="live-badge" data-state="${proj.live ? 'online' : 'repo'}">
          <span class="dot ${proj.live ? 'dot-live' : ''}" aria-hidden="true"></span>
          <span>${t(proj.badge)}</span>
        </span>
      </div>
      <div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.desc[lang]}</p>
      </div>
      <div class="project-tags">${proj.tags.map(tag => `<span class="tag mono">${tag}</span>`).join('')}</div>
      <div class="project-foot">
        <div class="profile-actions">${proj.links.map((link, i) => linkHtml(link, i, proj, t)).join('')}</div>
      </div>
    </div>
  </article>`
    )
    .join('')
}

export class ProjectsManager {
  constructor(i18n) {
    this.i18n = i18n
    this.grid = document.getElementById('projects-grid')
    // The English version is already in the built page.
    if (i18n.currentLang !== 'en') this.render()
  }

  render() {
    if (!this.grid) return
    this.grid.innerHTML = renderProjects(this.i18n.currentLang, key => this.i18n.t(key))
  }
}
