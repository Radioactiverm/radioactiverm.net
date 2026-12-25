export const projects = [
  {
    id: 'kdejebus',
    title: 'KdeJeBus.cz',
    desc: 'Live public transport map for the Vysočina region, plus trains across the whole Czech Republic. Shows where your bus, trolleybus or train is right now and how late it runs, with stop departures, a connection finder and delay alerts. Also a native Android app in beta.',
    descCs: 'Živá mapa veřejné dopravy na Vysočině a vlaků v celé ČR. Ukáže, kde je právě váš autobus, trolejbus nebo vlak a jaké má zpoždění, k tomu odjezdy ze zastávek, vyhledávač spojení a hlídání zpoždění. Také jako nativní aplikace pro Android v beta verzi.',
    tags: ['Node.js', 'MapLibre GL', 'SQLite', 'Kotlin', 'PWA'],
    links: [
      { href: 'https://kdejebus.cz', key: 'projects.visit' },
      { href: 'https://kdejebus.cz/android', key: 'projects.android' }
    ],
    tone: 'tone-primary',
    span: 12,
    icon: 'directions_bus',
    badge: 'projects.live',
    badgeState: 'online',
    isTransit: true
  },
  {
    id: 'materialboard',
    title: 'MaterialBoard',
    desc: 'Soundboard and voice changer for Linux with its own virtual microphone, so it works in Discord, games and OBS. Written entirely in Rust, with global hotkeys, a 5-band equaliser and voice effects.',
    descCs: 'Soundboard a měnič hlasu pro Linux s vlastním virtuálním mikrofonem, takže funguje v Discordu, hrách i OBS. Celý napsaný v Rustu, s globálními zkratkami, pětipásmovým ekvalizérem a hlasovými efekty.',
    tags: ['Rust', 'Slint', 'PipeWire', 'Material 3'],
    links: [
      { href: 'https://github.com/Radioactiverm/MaterialBoard/releases/latest', key: 'projects.download' },
      { href: 'https://github.com/Radioactiverm/MaterialBoard', key: 'projects.code' }
    ],
    tone: 'tone-secondary',
    span: 6,
    icon: 'graphic_eq',
    badge: 'projects.new',
    badgeState: 'repo'
  },
  {
    id: 'materialclips',
    title: 'Material Clips',
    desc: 'Self-hosted site for game clips: watch, trim and share them with one link that plays right in Discord. Runs in Docker, keeps the originals untouched, and its Linux recorder saves the game, microphone and Discord as separate tracks.',
    descCs: 'Vlastní web na herní klipy: přehrávání, střih a sdílení jedním odkazem, který se přehraje přímo v Discordu. Běží v Dockeru, originály nechává beze změny a nahrávání pro Linux ukládá hru, mikrofon a Discord do oddělených stop.',
    tags: ['Svelte 5', 'FastAPI', 'Docker', 'ffmpeg', 'Material 3'],
    links: [
      { href: 'https://github.com/Radioactiverm/MaterialClips/releases/latest', key: 'projects.download' },
      { href: 'https://github.com/Radioactiverm/MaterialClips', key: 'projects.code' }
    ],
    tone: 'tone-tertiary',
    span: 6,
    icon: 'movie',
    badge: 'projects.new',
    badgeState: 'repo'
  }
]
