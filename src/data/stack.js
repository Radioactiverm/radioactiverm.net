export const categories = [
  { id: 'all', key: 'stack.all' },
  { id: 'system', key: 'stack.system' },
  { id: 'homelab', key: 'stack.homelab' },
  { id: 'hardware', key: 'stack.hardware' },
  { id: 'code', key: 'stack.code' },
  { id: 'tools', key: 'stack.tools' }
]

export const stackItems = [
  {
    id: 'cachyos',
    name: 'CachyOS & Arch',
    desc: { en: 'Linux on my daily desktop', cs: 'Linux na mém hlavním počítači' },
    cat: 'system',
    icon: 'terminal'
  },
  {
    id: 'proxmox',
    name: 'Proxmox VE',
    desc: { en: 'Two nodes full of LXC containers', cs: 'Dva uzly plné LXC kontejnerů' },
    cat: 'homelab',
    icon: 'dns'
  },
  {
    id: 'homeassistant',
    name: 'Home Assistant',
    desc: { en: 'Smart home on a Raspberry Pi 5', cs: 'Chytrá domácnost na Raspberry Pi 5' },
    cat: 'homelab',
    icon: 'home_iot_device'
  },
  {
    id: 'cloudflare-tunnel',
    name: 'Cloudflare Tunnel',
    desc: { en: 'Public access to self-hosted sites', cs: 'Veřejný přístup k mým webům' },
    cat: 'homelab',
    icon: 'cloud'
  },
  {
    id: 'tailscale',
    name: 'Tailscale',
    desc: { en: 'Remote access to the home LAN', cs: 'Vzdálený přístup do domácí sítě' },
    cat: 'homelab',
    icon: 'vpn_lock'
  },
  {
    id: 'pterodactyl',
    name: 'Pterodactyl',
    desc: { en: 'Game server panel on two nodes', cs: 'Panel herních serverů na dvou uzlech' },
    cat: 'homelab',
    icon: 'sports_esports'
  },
  {
    id: 'docker',
    name: 'Docker',
    desc: { en: 'Web apps and game servers', cs: 'Webové aplikace a herní servery' },
    cat: 'homelab',
    icon: 'deployed_code'
  },
  {
    id: 'immich',
    name: 'Immich',
    desc: { en: 'Self-hosted photo library', cs: 'Vlastní knihovna fotek' },
    cat: 'homelab',
    icon: 'photo_library'
  },
  {
    id: 'adguard',
    name: 'AdGuard Home',
    desc: { en: 'DNS and ad blocking for the network', cs: 'DNS a blokování reklam v síti' },
    cat: 'homelab',
    icon: 'shield'
  },
  {
    id: 'esp32',
    name: 'ESP32 & ESP8266',
    desc: { en: 'Microcontroller builds', cs: 'Stavby s mikrokontroléry' },
    cat: 'hardware',
    icon: 'developer_board'
  },
  {
    id: 'esphome',
    name: 'ESPHome',
    desc: { en: 'Firmware for my own sensors', cs: 'Firmware pro vlastní senzory' },
    cat: 'hardware',
    icon: 'sensors'
  },
  {
    id: 'wled',
    name: 'WLED Builds',
    desc: { en: 'Addressable LED controllers', cs: 'Ovladače adresovatelných LED' },
    cat: 'hardware',
    icon: 'lightbulb'
  },
  {
    id: 'zigbee',
    name: 'Zigbee2MQTT',
    desc: { en: 'Zigbee sensors, plugs and switches', cs: 'Zigbee senzory, zásuvky a vypínače' },
    cat: 'hardware',
    icon: 'hub'
  },
  {
    id: 'octoprint',
    name: 'OctoPrint & 3D Printing',
    desc: { en: 'Ender 3 V2 run from a Raspberry Pi', cs: 'Ender 3 V2 řízený z Raspberry Pi' },
    cat: 'hardware',
    icon: 'print'
  },
  {
    id: 'networking',
    name: 'Home Networking',
    desc: { en: 'Wi-Fi 6, wired backbone and DNS', cs: 'Wi-Fi 6, kabelová páteř a DNS' },
    cat: 'hardware',
    icon: 'router'
  },
  {
    id: 'electrical',
    name: 'Electrical Engineering',
    desc: { en: 'Soldering, wiring and motor control', cs: 'Pájení, zapojování a ovládání motorů' },
    cat: 'hardware',
    icon: 'electrical_services'
  },
  {
    id: 'rust',
    name: 'Rust',
    desc: { en: 'Desktop and audio apps', cs: 'Desktopové a zvukové aplikace' },
    cat: 'code',
    icon: 'memory'
  },
  {
    id: 'python',
    name: 'Python',
    desc: { en: 'Scripts and API clients', cs: 'Skripty a API klienti' },
    cat: 'code',
    icon: 'data_object'
  },
  {
    id: 'javascript',
    name: 'JavaScript & Web APIs',
    desc: { en: 'Frontend and backend for the web', cs: 'Frontend i backend pro web' },
    cat: 'code',
    icon: 'javascript'
  },
  {
    id: 'htmlcss',
    name: 'HTML5 & Vanilla CSS',
    desc: { en: 'Material 3 interfaces, no framework', cs: 'Rozhraní v Material 3 bez frameworku' },
    cat: 'code',
    icon: 'palette'
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    desc: { en: 'Version control and releases', cs: 'Správa verzí a vydání' },
    cat: 'tools',
    icon: 'commit'
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    desc: { en: 'Notes and technical docs', cs: 'Poznámky a technická dokumentace' },
    cat: 'tools',
    icon: 'menu_book'
  }
]
