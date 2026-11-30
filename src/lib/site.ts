export const SITE_URL = 'https://iptv-trends-tv.com';
export const WHATSAPP_NUMBER = '212604034330';
export const WHATSAPP_DISPLAY = '+212 604 034 330';
export const EMAIL = 'info@iptv-trends-tv.com';

const SITE_DOMAIN = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '');

export function waLink(message: string): string {
  // Strip the FULL leading greeting, including the brand name, then prepend
  // the required "hello <domain>, " prefix.
  const body = message
    .replace(/^\s*(?:Hello|Hi|Hey)\s+IPTV\s+Trends\s+TV\s*,?\s*/i, '')
    .replace(/^\s*(?:Hello|Hi|Hey|Hei|Hej|Hallo|Olá)\s*(?:4K\s+Media[^,]*)?,?\s*/i, '')
    .replace(/^hello\s+iptv-trends-tv\.com,\s*/i, '');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`hello ${SITE_DOMAIN}, ${body}`)}`;
}
export const TRIAL_MESSAGE = 'I want to start my 24-hour free trial.';
export const BUY_MESSAGE = 'I want to buy a subscription.';
export const TRIAL_LINK = waLink(TRIAL_MESSAGE);
export const BUY_LINK = waLink(BUY_MESSAGE);

export function buyMessageForPlan(tier: string, name: string, price: number): string {
  return `I want to buy the ${tier} ${name} plan ($${price.toFixed(2)}).`;
}
export function buyLinkForPlan(tier: string, name: string, price: number): string {
  return waLink(buyMessageForPlan(tier, name, price));
}

export type Plan = {
  name: string;
  months: string;
  price: number;
  perMonth?: string;
  devices: number;
};

export const PREMIUM_PLANS: Plan[] = [
  { name: '1 month', months: '1 mo', price: 19.99, devices: 1 },
  { name: '3 months', months: '3 mo', price: 49.99, perMonth: '$16.66/mo', devices: 1 },
  { name: '6 months', months: '6 mo', price: 79.99, perMonth: '$13.33/mo', devices: 1 },
  { name: '12 months', months: '12 mo', price: 99.99, perMonth: '$8.33/mo', devices: 1 },
  { name: '12 months — 2 devices', months: '12 mo', price: 159.99, devices: 2 },
  { name: '12 months — 3 devices', months: '12 mo', price: 224.99, devices: 3 },
  { name: '12 months — 4 devices', months: '12 mo', price: 269.99, devices: 4 },
];

export const BASIC_PLANS: Plan[] = [
  { name: '1 month', months: '1 mo', price: 14.99, devices: 1 },
  { name: '3 months', months: '3 mo', price: 24.99, perMonth: '$8.33/mo', devices: 1 },
  { name: '6 months', months: '6 mo', price: 39.99, perMonth: '$6.66/mo', devices: 1 },
  { name: '12 months', months: '12 mo', price: 59.99, perMonth: '$4.99/mo', devices: 1 },
  { name: '12 months — 2 devices', months: '12 mo', price: 109.99, devices: 2 },
  { name: '12 months — 3 devices', months: '12 mo', price: 159.99, devices: 3 },
  { name: '12 months — 4 devices', months: '12 mo', price: 199.99, devices: 4 },
];

export const PREMIUM_FEATURES = [
  '57,000+ live channels',
  '185,000+ movies',
  '49,000+ series',
  'NFL, NBA, UFC, boxing PPV & Champions League',
  'All sports & PPV included',
  'HBO, Showtime, Starz & premium channels',
  'TV guide (EPG)',
  'HD / FHD / 4K / 8K quality',
  'Fast, stable streaming',
  'WhatsApp support',
];

export const BASIC_FEATURES = [
  '10,000+ channels',
  '80,000 VOD (movies & series)',
  'NFL, NBA & Champions League',
  'EPG TV guide',
  'Free updates',
  'Support on WhatsApp',
  'HD / FHD',
  'All devices',
];

export const CHANNELS = [
  'ABC', 'NBC', 'CBS', 'FOX', 'ESPN', 'ESPN2', 'NFL Network', 'NBA TV',
  'HBO', 'Showtime', 'Starz', 'Cinemax', 'TNT', 'TBS', 'AMC', 'FX',
  'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN', 'Paramount+',
];

export type DeviceGuide = {
  id: string;
  name: string;
  note: string;
  app: string;
  steps: string[];
};

export const DEVICES: DeviceGuide[] = [
  {
    id: 'firestick', name: 'Amazon Firestick / Fire TV', note: 'Fire TV Stick, Stick 4K, Stick 4K Max and Fire TV Cube.',
    app: 'IBO Pro Player via Downloader (ask on WhatsApp for the current code)',
    steps: [
      "Settings → My Fire TV → Developer Options → turn on 'Apps from Unknown Sources'.",
      'Install the Downloader app from the Amazon Appstore and open it.',
      'Download IBO Pro Player via Downloader (ask on WhatsApp for the current code) and press Go to start the download.',
      'Install IBO Pro Player, open the app and copy the MAC address + key shown on screen.',
      'Send the MAC + key to us on WhatsApp — we activate your playlist, then restart the app.',
    ],
  },
  {
    id: 'smart-tv', name: 'Smart TV', note: 'Samsung (Tizen) and LG (webOS) Smart TVs.',
    app: 'IBO Player / Smart IPTV from your TV app store',
    steps: [
      'Open the app store on your Samsung or LG TV and install IBO Player.',
      'Open IBO Player and note the MAC address + key shown on screen.',
      'Send the MAC + key to us on WhatsApp and we activate your playlist.',
      'Restart IBO Player — your channels and VOD load automatically.',
      'Use the TV remote to browse live TV, movies and series.',
    ],
  },
  {
    id: 'android', name: 'Android phone / tablet', note: 'All Android phones and tablets.',
    app: 'IPTV Smarters Pro / TiviMate',
    steps: [
      'Install IPTV Smarters Pro from Google Play.',
      'Choose "Login with Xtream Codes API".',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Tap Add User and wait for the channels and EPG to load.',
      'Start watching — favorites and catch-up are built in.',
    ],
  },
  {
    id: 'android-tv', name: 'Android TV / Google TV', note: 'Android TV boxes, Google TV Streamer, Chromecast with Google TV.',
    app: 'TiviMate',
    steps: [
      'Install TiviMate from Google Play on your Android TV.',
      'Open TiviMate and choose Add Playlist, then Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Let the playlist and EPG update, then browse the TV guide.',
      'Add favorites so your top channels are one click away.',
    ],
  },
  {
    id: 'iphone', name: 'iPhone / iPad', note: 'iOS and iPadOS devices.',
    app: 'IPTV Smarters Pro / GSE Smart IPTV',
    steps: [
      'Install IPTV Smarters Pro from the App Store.',
      'Choose "Login with Xtream Codes API".',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Tap Add User and let the guide load.',
      'Watch live TV anywhere — over Wi-Fi or mobile data.',
    ],
  },
  {
    id: 'apple-tv', name: 'Apple TV', note: 'Apple TV 4K and Apple TV HD.',
    app: 'IPTV Smarters Pro / iPlayTV',
    steps: [
      'Install your IPTV player from the App Store on Apple TV.',
      'Open the app and choose Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Wait for the playlist and EPG to load.',
      'Browse the guide with the Siri Remote.',
    ],
  },
  {
    id: 'mac', name: 'Mac', note: 'macOS computers and laptops.',
    app: 'IPTV Smarters Pro / VLC',
    steps: [
      'Install IPTV Smarters Pro for Mac or open VLC.',
      'Log in with the Xtream Codes details we send you on WhatsApp.',
      'Let the channel list and EPG load.',
      'Use full screen for the big-picture experience.',
      'Message us on WhatsApp if a channel needs updating.',
    ],
  },
  {
    id: 'windows', name: 'Windows', note: 'Windows 10 and 11 computers and laptops.',
    app: 'IPTV Smarters Pro / VLC / MyIPTV Player',
    steps: [
      'Install IPTV Smarters Pro for Windows.',
      'Log in with the Xtream Codes details we send you on WhatsApp.',
      'Let the playlist and EPG load.',
      'Pin the app to the taskbar for one-click TV.',
      'For 4K, use a wired (Ethernet) connection where possible.',
    ],
  },
  {
    id: 'mag', name: 'MAG box', note: 'MAG 524, MAG 540 and other MAG boxes.',
    app: 'Built-in portal (Stalker)',
    steps: [
      'Go to Settings → System Settings → Servers → Portals.',
      'Enter the portal URL we send you on WhatsApp.',
      'Restart the box and let the portal load.',
      'Your channels load in the built-in interface.',
      'If the portal does not load, send your MAC address to us on WhatsApp.',
    ],
  },
  {
    id: 'enigma2', name: 'Enigma2', note: 'Enigma2 satellite receivers.',
    app: 'Xtream Codes / M3U bouquet',
    steps: [
      'Send your device details to us on WhatsApp and we get your line ready.',
      'We send the playlist / bouquet file to your receiver.',
      'Upload the bouquet to your Enigma2 box and restart it.',
      'The channels show in your bouquet list.',
      'Message us on WhatsApp if a bouquet needs updating.',
    ],
  },
  {
    id: 'formuler', name: 'Formuler', note: 'Formuler Z11 Pro Max and other Formuler boxes.',
    app: 'MYTVOnline',
    steps: [
      'Open MYTVOnline on your Formuler box.',
      'Choose Add Portal and enter the portal details we send you on WhatsApp.',
      'Connect and let the playlist load.',
      'Browse live TV, VOD and EPG in MYTVOnline.',
      'Use the remote to set up favorites and recordings.',
    ],
  },
  {
    id: 'nvidia', name: 'Nvidia Shield', note: 'Nvidia Shield TV and Shield TV Pro.',
    app: 'TiviMate',
    steps: [
      'Install TiviMate from Google Play on your Shield.',
      'Open TiviMate and add a playlist with Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Let the EPG update and enjoy 4K streaming.',
      'The Shield handles 4K and upscaling better than any other box.',
    ],
  },
  {
    id: 'roku', name: 'Roku', note: 'Roku sticks and Roku TVs.',
    app: 'Screen mirroring / casting',
    steps: [
      'Roku does not run IPTV player apps directly — use screen mirroring instead.',
      'Install IPTV Smarters Pro on your phone or tablet.',
      'Log in with the details we send you on WhatsApp.',
      'Cast or mirror your phone screen to your Roku.',
      'For the best experience, use a Firestick or Android TV box on the same TV.',
    ],
  },
];

export const HOME_FAQ = [
  { q: 'What is IPTV Trends TV?', a: 'IPTV Trends TV is an independent review and setup guide for IPTV Trends, written for viewers in the USA. We explain the prices, the channel list, the free trial, Firestick setup and how to fix buffering — and we connect you to the service itself through WhatsApp for activation and support. We are not affiliated with IPTV Trends.' },
  { q: 'Is IPTV Trends legit?', a: 'IPTV Trends is a paid IPTV service that has been sold in the USA for several years. The honest check is the free 24-hour trial: it needs no card details, so you can test the channels, the picture quality and the support yourself before you pay anything. Read the full review on this site before you decide.' },
  { q: 'How much does IPTV Trends cost?', a: 'Premium starts at $19.99 for one month, $49.99 for three months, $79.99 for six months and $99.99 for twelve months, with multi-device annual plans at $159.99 (2 devices), $224.99 (3 devices) and $269.99 (4 devices). Basic starts at $14.99 a month and $59.99 a year. See the Plans page for the full comparison.' },
  { q: 'How does the free 24-hour trial work?', a: 'Message us on WhatsApp and we activate a free 24-hour trial — no card details needed. Test every channel, every sport and every movie in the evening before you pay anything.' },
  { q: 'Is the free trial really free?', a: 'Yes. The 24-hour trial costs nothing and asks for no card details, so there is nothing to cancel and nothing to charge. You get full Premium access for 24 hours — all channels, all movies and series, all sports and PPV.' },
  { q: 'What happens after the 24 hours?', a: 'Nothing happens automatically. The trial simply ends — we never asked for your card, so we cannot charge you. If you liked it, message us on WhatsApp and pick a plan (Basic from $14.99/month, Premium from $19.99/month). If not, walk away; there is nothing to cancel.' },
  { q: 'How do I activate the trial?', a: 'Tap any free-trial button on this site — it opens WhatsApp with the trial message ready to send. Tell us which device you watch on, and we send your login details. Activation usually takes a few minutes, and support stays on WhatsApp if anything does not work.' },
  { q: 'Which devices work with IPTV Trends?', a: 'Firestick, Fire TV, Samsung and LG Smart TVs, Android TV, Android and iOS phones and tablets, Apple TV, Windows, Mac, MAG, Enigma2, Formuler, Nvidia Shield and Roku (via mirroring). Step-by-step guides are on the Install page.' },
  { q: 'What is the refund policy?', a: 'If the service does not work and support cannot fix it, you can request a refund. See the Refund Policy page for the full terms.' },
];
