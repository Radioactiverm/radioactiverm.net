const CACHE_KEY = 'rm:github:cache:v2'
const CACHE_TTL = 10 * 60 * 1000

const EMPTY_DATA = { repos: '–', stars: '–', followers: '–', since: '2020', heat: new Array(30).fill(0), feed: [] }

const EVENTS = {
  PushEvent: { key: 'gh.event.push', icon: 'commit' },
  CreateEvent: { key: 'gh.event.create', icon: 'add_circle' },
  ReleaseEvent: { key: 'gh.event.release', icon: 'new_releases' },
  WatchEvent: { key: 'gh.event.star', icon: 'star' },
  ForkEvent: { key: 'gh.event.fork', icon: 'fork_right' },
  PullRequestEvent: { key: 'gh.event.pr', icon: 'merge' },
  IssuesEvent: { key: 'gh.event.issue', icon: 'adjust' },
  IssueCommentEvent: { key: 'gh.event.issue', icon: 'adjust' }
}
const OTHER_EVENT = { key: 'gh.event.other', icon: 'commit' }

const escapeHtml = value =>
  String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])

export class GitHubManager {
  constructor(i18n) {
    this.i18n = i18n
    this.card = document.getElementById('card-github')
    this.stateBtn = document.getElementById('gh-state')
    this.stateText = document.getElementById('gh-state-text')
    this.reposEl = document.getElementById('gh-repos')
    this.starsEl = document.getElementById('gh-stars')
    this.followersEl = document.getElementById('gh-followers')
    this.sinceEl = document.getElementById('gh-since')
    this.heatContainer = document.getElementById('gh-heat')
    this.feedContainer = document.getElementById('gh-feed')

    if (this.stateBtn) {
      this.stateBtn.addEventListener('click', () => this.fetchData(true))
    }

    this.fetchData(false)
  }

  getCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw)
      return parsed
    } catch {
      return null
    }
  }

  setCache(data) {
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          timestamp: Date.now(),
          data
        })
      )
    } catch {}
  }

  async fetchData(forceRefresh = false) {
    this.setCardState('loading', 'sync')

    const cached = this.getCache()
    const now = Date.now()
    if (!forceRefresh && cached && now - cached.timestamp < CACHE_TTL) {
      this.render(cached.data)
      this.setCardState('cached', 'gh.cached')
      return
    }

    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch('https://api.github.com/users/Radioactiverm'),
        fetch('https://api.github.com/users/Radioactiverm/repos?per_page=100&sort=updated'),
        fetch('https://api.github.com/users/Radioactiverm/events/public?per_page=100')
      ])

      if ([403, 429].includes(userRes.status) || [403, 429].includes(reposRes.status)) {
        if (cached && cached.data) {
          this.render(cached.data)
          this.setCardState('limited', 'gh.limited')
          return
        }
        this.render(EMPTY_DATA)
        this.setCardState('limited', 'gh.limited')
        return
      }

      if (!userRes.ok || !reposRes.ok) {
        throw new Error('GitHub API response not ok')
      }

      const userData = await userRes.json()
      const reposData = await reposRes.json()
      const eventsData = eventsRes.ok ? await eventsRes.json() : []

      const totalStars = Array.isArray(reposData)
        ? reposData.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
        : EMPTY_DATA.stars

      const sinceYear = userData.created_at ? new Date(userData.created_at).getFullYear().toString() : '2020'

      const heat = this.processEventsHeatmap(eventsData)
      const feed = this.processEventsFeed(eventsData)

      const payload = {
        repos: userData.public_repos ?? EMPTY_DATA.repos,
        stars: totalStars,
        followers: userData.followers ?? EMPTY_DATA.followers,
        since: sinceYear,
        heat,
        feed
      }

      this.setCache(payload)
      this.render(payload)
      this.setCardState('live', 'gh.sync')
    } catch {
      if (cached && cached.data) {
        this.render(cached.data)
        this.setCardState('cached', 'gh.cached')
      } else {
        this.render(EMPTY_DATA)
        this.setCardState('offline', 'gh.offline')
      }
    }
  }

  processEventsHeatmap(events) {
    const counts = new Array(30).fill(0)
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000

    if (Array.isArray(events)) {
      events.forEach(ev => {
        if (!ev.created_at) return
        const evTime = new Date(ev.created_at).getTime()
        const dayDiff = Math.floor((now - evTime) / oneDay)
        if (dayDiff >= 0 && dayDiff < 30) {
          counts[29 - dayDiff]++
        }
      })
    }

    return counts
  }

  processEventsFeed(events) {
    if (!Array.isArray(events)) return []
    return events
      .filter(ev => ev.repo?.name)
      .slice(0, 3)
      .map(ev => ({
        type: ev.type,
        repo: ev.repo.name,
        at: ev.created_at,
        detail:
          ev.type === 'ReleaseEvent'
            ? ev.payload?.release?.tag_name || ''
            : (ev.payload?.ref || ev.payload?.ref_type || '').replace('refs/heads/', '')
      }))
  }

  formatRelativeTime(iso) {
    const min = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000))
    const format = new Intl.RelativeTimeFormat(this.i18n.currentLang, { numeric: 'auto', style: 'short' })
    if (min < 60) return format.format(-min, 'minute')
    if (min < 1440) return format.format(-Math.floor(min / 60), 'hour')
    return format.format(-Math.floor(min / 1440), 'day')
  }

  handleLangChange() {
    if (this.data) this.render(this.data)
    if (this.stateKey) this.setCardState(this.card?.dataset.state, this.stateKey)
  }

  render(data) {
    this.data = data
    if (this.reposEl) {
      this.reposEl.textContent = data.repos.toString()
      this.reposEl.classList.remove('skeleton')
    }
    if (this.starsEl) {
      this.starsEl.textContent = data.stars.toString()
      this.starsEl.classList.remove('skeleton')
    }
    if (this.followersEl) {
      this.followersEl.textContent = data.followers.toString()
      this.followersEl.classList.remove('skeleton')
    }
    if (this.sinceEl) {
      this.sinceEl.textContent = data.since.toString()
      this.sinceEl.classList.remove('skeleton')
    }

    if (this.heatContainer && Array.isArray(data.heat)) {
      const maxCount = Math.max(1, ...data.heat)
      this.heatContainer.innerHTML = data.heat
        .map((count, idx) => {
          const ratio = (count / maxCount).toFixed(2)
          return `<span style="--h:${ratio}; --bi:${idx}" ${count === 0 ? 'data-empty="true"' : ''} title="${count} events"></span>`
        })
        .join('')
    }

    if (this.feedContainer && Array.isArray(data.feed)) {
      this.feedContainer.innerHTML = data.feed.length
        ? data.feed
            .map(item => {
              const event = EVENTS[item.type] ?? OTHER_EVENT
              const title = this.i18n.t(event.key).replace('{0}', item.detail || '').trim()
              return `
          <li>
            <span class="gh-feed-icon"><span class="ms" aria-hidden="true">${event.icon}</span></span>
            <span class="gh-feed-text">
              <b><a href="https://github.com/${escapeHtml(item.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.repo.replace('Radioactiverm/', ''))}</a></b>
              <span>${escapeHtml(title)}</span>
            </span>
            <span class="gh-feed-time mono">${this.formatRelativeTime(item.at)}</span>
          </li>`
            })
            .join('')
        : `<li class="gh-feed-empty">${this.i18n.t('gh.noActivity')}</li>`
    }
  }

  setCardState(state, textKey) {
    this.stateKey = textKey
    if (this.card) this.card.dataset.state = state
    if (this.stateText && this.i18n) {
      this.stateText.textContent = this.i18n.t(textKey) || state
    }
  }
}
