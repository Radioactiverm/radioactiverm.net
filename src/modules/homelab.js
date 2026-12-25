import { terminalCommand, homelabCategories, homelabRoutes, homelabHosts } from '../data/homelab.js'

const allServices = homelabHosts.flatMap(host => [...host.services, ...(host.group?.services ?? [])])

function serviceHtml(service, lang) {
  return `
    <li class="svc" data-cat="${service.cat}">
      <span class="svc-icon"><span class="ms" aria-hidden="true">${service.icon}</span></span>
      <span class="svc-text">
        <span class="svc-name">${service.name}</span>
        <span class="svc-desc">${service.desc[lang]}</span>
      </span>
    </li>`
}

export function renderHomelabMap(lang, t) {
  const routes = homelabRoutes
    .map(
      route => `
    <li class="route-tile">
      <span class="svc-icon"><span class="ms" aria-hidden="true">${route.icon}</span></span>
      <span class="svc-text">
        <span class="svc-name">${route.name}</span>
        <span class="svc-desc">${route.desc[lang]}</span>
      </span>
    </li>`
    )
    .join('')

  const hosts = homelabHosts
    .map(host => {
      const group = host.group
        ? `
      <div class="host-group">
        <h4 class="host-group-title mono"><span class="ms" aria-hidden="true">${host.group.icon}</span>${host.group.name}</h4>
        <ul class="svc-list">${host.group.services.map(s => serviceHtml(s, lang)).join('')}</ul>
      </div>`
        : ''
      return `
    <section class="host" style="--host-span:${host.span}" aria-labelledby="host-${host.id}">
      <header class="host-head">
        <span class="host-icon"><span class="ms" aria-hidden="true">${host.icon}</span></span>
        <div>
          <h3 class="host-name mono" id="host-${host.id}">${host.name}</h3>
          <p class="host-hw">${host.hw[lang]}</p>
        </div>
      </header>
      <ul class="svc-list">${host.services.map(s => serviceHtml(s, lang)).join('')}</ul>
      ${group}
    </section>`
    })
    .join('')

  return `
    <div class="map-edge">
      <span class="map-internet"><span class="ms" aria-hidden="true">public</span>${t('homelab.internet')}</span>
      <ul class="map-routes">${routes}</ul>
    </div>
    <div class="map-hosts">${hosts}</div>`
}

export function renderHomelabFilters(active, t) {
  return homelabCategories
    .map(cat => {
      const count = cat === 'all' ? allServices.length : allServices.filter(s => s.cat === cat).length
      return `
    <button type="button" class="chip chip-filter sl ripple" data-cat="${cat}" aria-pressed="${cat === active}">
      <span class="ms chip-check" aria-hidden="true">check</span>
      <span>${t(`homelab.cat.${cat}`)}</span>
      <span class="chip-count mono">${count}</span>
    </button>`
    })
    .join('')
}

export class HomelabManager {
  constructor(i18n) {
    this.i18n = i18n
    this.active = 'all'
    this.map = document.getElementById('homelab-map')
    this.filters = document.getElementById('homelab-filters')
    this.cmd = document.getElementById('term-cmd')

    if (i18n.currentLang !== 'en') this.render()

    this.filters?.addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]')
      if (btn) this.setCategory(btn.dataset.cat)
    })
    this.typeWhenVisible()
  }

  render() {
    const t = key => this.i18n.t(key)
    if (this.map) this.map.innerHTML = renderHomelabMap(this.i18n.currentLang, t)
    if (this.filters) this.filters.innerHTML = renderHomelabFilters(this.active, t)
    this.applyFilter()
  }

  setCategory(cat) {
    this.active = cat === this.active ? 'all' : cat
    this.filters.querySelectorAll('[data-cat]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.cat === this.active))
    })
    this.applyFilter()
  }

  applyFilter() {
    this.map?.querySelectorAll('.svc').forEach(el => {
      el.classList.toggle('is-dimmed', this.active !== 'all' && el.dataset.cat !== this.active)
    })
  }

  typeWhenVisible() {
    if (!this.cmd) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      this.cmd.textContent = terminalCommand
      return
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      let i = 0
      const timer = setInterval(() => {
        this.cmd.textContent = terminalCommand.slice(0, ++i)
        if (i >= terminalCommand.length) clearInterval(timer)
      }, 35)
    })
    observer.observe(this.cmd.parentElement)
  }
}
