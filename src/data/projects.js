export const projects = [
  {
    id: 'kdejebus',
    title: 'KdeJeBus.cz',
    desc: {
      en: 'Live public transport map for the Vysočina region, plus trains across the whole Czech Republic. Shows where your bus, trolleybus or train is right now and how late it runs, with stop departures, a connection finder and delay alerts.',
      cs: 'Živá mapa veřejné dopravy na Vysočině a vlaků v celé ČR. Ukáže, kde je právě váš autobus, trolejbus nebo vlak a jaké má zpoždění, k tomu odjezdy ze zastávek, vyhledávač spojení a hlídání zpoždění.'
    },
    tags: ['JavaScript', 'MapLibre GL', 'Real-time data', 'OpenStreetMap'],
    links: [{ href: 'https://kdejebus.cz', key: 'projects.visit' }],
    tone: 'tone-primary',
    span: 12,
    icon: 'directions_bus',
    badge: 'projects.live',
    live: true,
    isTransit: true
  },
  {
    id: 'materialboard',
    title: 'MaterialBoard',
    desc: {
      en: 'Soundboard and voice changer for Linux with its own virtual microphone, so it works in Discord, games and OBS. Written entirely in Rust, with global hotkeys, a 5-band equaliser and packages for Debian, Fedora, openSUSE and Arch.',
      cs: 'Soundboard a měnič hlasu pro Linux s vlastním virtuálním mikrofonem, takže funguje v Discordu, hrách i OBS. Celý napsaný v Rustu, s globálními zkratkami, pětipásmovým ekvalizérem a balíčky pro Debian, Fedoru, openSUSE a Arch.'
    },
    tags: ['Rust', 'PipeWire', 'Slint', 'Material 3', 'GPL-3.0'],
    links: [
      { href: 'https://github.com/Radioactiverm/MaterialBoard/releases/latest', key: 'projects.download' },
      { href: 'https://github.com/Radioactiverm/MaterialBoard', key: 'projects.code' }
    ],
    tone: 'tone-secondary',
    span: 6,
    icon: 'graphic_eq',
    badge: 'projects.openSource'
  },
  {
    id: 'elektrohelper',
    title: 'ElektroHelper',
    desc: {
      en: 'Free study site for apprentice electricians, in Czech. Interactive contactor circuits that show where the current flows, a three-phase motor simulator with protection devices, calculators and flashcards.',
      cs: 'Studijní web zdarma pro budoucí elektrikáře. Interaktivní schémata stykačového ovládání, na kterých je vidět, kudy teče proud, simulátor třífázového motoru s jištěním, výpočty a kartičky na procvičování.'
    },
    tags: ['Simulator', 'Interactive schematics', 'Education'],
    links: [{ href: 'https://ele.radioactiverm.net', key: 'projects.visit' }],
    tone: 'tone-tertiary',
    span: 6,
    icon: 'electrical_services',
    badge: 'projects.live',
    live: true
  }
]
