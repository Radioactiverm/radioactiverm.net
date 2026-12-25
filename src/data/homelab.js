// This file is public. Keep addresses, ports, container IDs, admin hostnames and security details out of it.
export const terminalCommand = './homelab.sh --map'

export const homelabCategories = ['all', 'network', 'web', 'games', 'data', 'home']

export const homelabRoutes = [
  {
    name: 'Cloudflare Tunnel',
    desc: { en: 'Websites, no open ports at home', cs: 'Weby, doma žádné otevřené porty' },
    icon: 'cloud'
  },
  {
    name: 'playit.gg',
    desc: { en: 'Players joining the game servers', cs: 'Hráči na herních serverech' },
    icon: 'sports_esports'
  }
]

export const homelabHosts = [
  {
    id: 'pve1',
    name: 'pve1',
    hw: { en: 'Intel NUC · 16 GB RAM · Proxmox VE', cs: 'Intel NUC · 16 GB RAM · Proxmox VE' },
    icon: 'dns',
    span: 7,
    services: [
      {
        name: 'KdeJeBus.cz',
        desc: { en: 'Live transit map, first to boot', cs: 'Živá mapa dopravy, startuje první' },
        cat: 'web',
        icon: 'directions_bus'
      },
      {
        name: 'NAS',
        desc: { en: 'Backups and file storage', cs: 'Zálohy a úložiště souborů' },
        cat: 'data',
        icon: 'hard_drive'
      },
      {
        name: 'Vault',
        desc: { en: 'Private vault', cs: 'Soukromý trezor' },
        cat: 'data',
        icon: 'lock'
      },
      {
        name: 'cloudflared',
        desc: { en: 'Tunnel connector 1 of 2', cs: 'Konektor tunelu 1 ze 2' },
        cat: 'network',
        icon: 'cloud'
      },
      {
        name: 'playit agent',
        desc: { en: 'Game traffic', cs: 'Herní provoz' },
        cat: 'network',
        icon: 'cable'
      }
    ],
    group: {
      name: 'Docker host',
      icon: 'deployed_code',
      services: [
        {
          name: 'radioactiverm.net',
          desc: { en: 'The site you are on', cs: 'Web, na kterém právě jste' },
          cat: 'web',
          icon: 'language'
        },
        {
          name: 'ElektroHelper',
          desc: { en: 'Study site for electricians', cs: 'Studijní web pro elektrikáře' },
          cat: 'web',
          icon: 'electrical_services'
        },
        {
          name: 'Fireshare',
          desc: { en: 'Game clips', cs: 'Herní klipy' },
          cat: 'data',
          icon: 'movie'
        },
        {
          name: 'Obsidian sync',
          desc: { en: 'Notes on every device', cs: 'Poznámky na všech zařízeních' },
          cat: 'data',
          icon: 'menu_book'
        },
        {
          name: 'Homebox',
          desc: { en: 'Parts and tools inventory', cs: 'Inventář součástek a nářadí' },
          cat: 'data',
          icon: 'inventory_2'
        }
      ]
    }
  },
  {
    id: 'pve2',
    name: 'pve2',
    hw: { en: 'i5 desktop · 32 GB RAM · GTX 1060 · Proxmox VE', cs: 'i5 desktop · 32 GB RAM · GTX 1060 · Proxmox VE' },
    icon: 'dns',
    span: 5,
    services: [
      {
        name: 'Pterodactyl',
        desc: { en: 'Game panel and Minecraft servers', cs: 'Herní panel a Minecraft servery' },
        cat: 'games',
        icon: 'sports_esports'
      },
      {
        name: 'Immich',
        desc: { en: 'Photo library, GPU accelerated', cs: 'Knihovna fotek s akcelerací na GPU' },
        cat: 'data',
        icon: 'photo_library'
      },
      {
        name: 'cloudflared',
        desc: { en: 'Tunnel connector 2 of 2', cs: 'Konektor tunelu 2 ze 2' },
        cat: 'network',
        icon: 'cloud'
      },
      {
        name: 'playit agent',
        desc: { en: 'Game traffic', cs: 'Herní provoz' },
        cat: 'network',
        icon: 'cable'
      }
    ]
  },
  {
    id: 'homeassistant',
    name: 'home assistant',
    hw: { en: 'Raspberry Pi 5 · HA OS', cs: 'Raspberry Pi 5 · HA OS' },
    icon: 'home_iot_device',
    span: 4,
    services: [
      {
        name: 'Home Assistant',
        desc: { en: 'Automations and lab monitoring', cs: 'Automatizace a dohled nad labem' },
        cat: 'home',
        icon: 'home'
      },
      {
        name: 'Zigbee2MQTT',
        desc: { en: 'Sensors, plugs and switches', cs: 'Senzory, zásuvky a vypínače' },
        cat: 'home',
        icon: 'hub'
      },
      {
        name: 'AdGuard Home',
        desc: { en: 'DNS and ad blocking', cs: 'DNS a blokování reklam' },
        cat: 'network',
        icon: 'shield'
      }
    ]
  },
  {
    id: 'lifebook',
    name: 'lifebook',
    hw: { en: 'Old Fujitsu laptop · Debian', cs: 'Starý notebook Fujitsu · Debian' },
    icon: 'laptop',
    span: 4,
    services: [
      {
        name: 'Pterodactyl Wings',
        desc: { en: 'Second game server node', cs: 'Druhý uzel pro herní servery' },
        cat: 'games',
        icon: 'sports_esports'
      },
      {
        name: 'Christmas SMP',
        desc: { en: 'Seasonal Minecraft server', cs: 'Sezónní Minecraft server' },
        cat: 'games',
        icon: 'ac_unit'
      },
      {
        name: 'playit agent',
        desc: { en: 'Game traffic', cs: 'Herní provoz' },
        cat: 'network',
        icon: 'cable'
      }
    ]
  },
  {
    id: 'workshop',
    name: 'workshop',
    hw: { en: 'Things with firmware', cs: 'Věci s firmwarem' },
    icon: 'developer_board',
    span: 4,
    services: [
      {
        name: 'OctoPrint',
        desc: { en: 'Raspberry Pi driving an Ender 3 V2', cs: 'Raspberry Pi ovládá Ender 3 V2' },
        cat: 'home',
        icon: 'print'
      },
      {
        name: 'WLED ×3',
        desc: { en: 'LED matrix and two strips', cs: 'LED matice a dva pásky' },
        cat: 'home',
        icon: 'lightbulb'
      },
      {
        name: 'ESPHome',
        desc: { en: 'Custom ESP32 controllers', cs: 'Vlastní ovladače s ESP32' },
        cat: 'home',
        icon: 'sensors'
      }
    ]
  }
]
