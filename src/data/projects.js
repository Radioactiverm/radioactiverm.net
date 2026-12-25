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
    span: 7,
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
    span: 5,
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
  },
  {
    id: 'elektrohelper',
    title: 'ElektroHelper',
    desc: 'Study site for apprentice electricians, in Czech. Interactive contactor circuits that show where the current flows, a three-phase motor simulator with protection devices, calculators and flashcards.',
    descCs: 'Studijní web pro budoucí elektrikáře. Interaktivní schémata stykačového ovládání, na kterých je vidět, kudy teče proud, simulátor třífázového motoru s jištěním, výpočty a kartičky na procvičování.',
    tags: ['Node.js', 'SQLite', 'Simulator', 'Education'],
    links: [{ href: 'https://ele.radioactiverm.net', key: 'projects.visit' }],
    tone: '',
    span: 6,
    icon: 'electrical_services',
    badge: 'projects.live',
    badgeState: 'online'
  },
  {
    id: 'homelab',
    title: 'Proxmox &amp; Home Assistant Lab',
    desc: 'Two Proxmox VE nodes running LXC containers for my sites, Pterodactyl game servers and Immich, published through Cloudflare Tunnel. Home Assistant, Zigbee2MQTT and AdGuard Home run on a Raspberry Pi.',
    descCs: 'Dva uzly Proxmox VE s LXC kontejnery pro moje weby, herní servery Pterodactyl a Immich, zveřejněné přes Cloudflare Tunnel. Home Assistant, Zigbee2MQTT a AdGuard Home běží na Raspberry Pi.',
    tags: ['Proxmox VE', 'Home Assistant', 'Cloudflare Tunnel', 'Pterodactyl', 'Zigbee'],
    links: [{ href: 'https://github.com/Radioactiverm', key: 'projects.github' }],
    tone: '',
    span: 6,
    icon: 'router',
    badge: 'projects.homelab',
    badgeState: 'online'
  },
  {
    id: 'wled-iot',
    title: 'ESP32 &amp; WLED Hardware Builds',
    desc: 'Custom PCB and microcontroller builds running WLED firmware and ESPHome. Features level shifters, noise filtering, addressable WS2812B strips, and sensor nodes.',
    descCs: 'Vlastní zapojení mikrokontrolerů s firmwarem WLED a ESPHome. Převodníky logických úrovní, filtrace šumu, adresovatelné LED pásky a senzorické sondy.',
    tags: ['ESP32', 'WLED', 'ESPHome', 'Electronics', 'Soldering'],
    links: [{ href: 'https://github.com/Radioactiverm', key: 'projects.github' }],
    tone: 'tone-tertiary',
    span: 6,
    icon: 'developer_board',
    badge: 'projects.hardware',
    badgeState: 'hardware'
  },
  {
    id: 'dpmj-api',
    title: 'dpmj-api',
    desc: 'Reverse-engineered API docs and clients for Jihlava transit (DPMJ). Bridges digital VHF/UHF MotoTRBO radio packets and ArcGIS REST MapServer into JSON feeds.',
    descCs: 'Dokumentace a reverzní inženýrství API pro MHD Jihlava (DPMJ). Propojuje rádiovou telemetrii MotoTRBO a ArcGIS MapServer do přehledného JSON rozhraní.',
    tags: ['ArcGIS REST', 'Python', 'Reverse Engineering', 'Open Data'],
    links: [],
    tone: 'tone-secondary',
    span: 6,
    icon: 'hub',
    badge: 'projects.active',
    badgeState: 'repo'
  },
  {
    id: 'flipper-fsociety',
    title: 'flipper-fsociety-asset-pack',
    desc: 'Custom graphics, animations and icon pack for Flipper Zero inspired by Mr. Robot and the Fsociety aesthetic, optimized for the 128x64 monochromatic display.',
    descCs: 'Balíček animací, ikon a grafických podkladů pro Flipper Zero inspirovaný seriálem Mr. Robot a estetikou Fsociety, navržený pro 128x64 LCD.',
    tags: ['Flipper Zero', 'Pixel Art', 'C', 'Asset Pack'],
    links: [],
    tone: '',
    span: 6,
    icon: 'videogame_asset',
    badge: 'projects.stable',
    badgeState: 'repo'
  }
]
