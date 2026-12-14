const CACHE = 'poker-kloo-web-v11';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html', './manifest.json', './icon-512.png', './BOOKOSB.TTF', './splash_port_21.png', './exit.mp3', './IMPACT.TTF', './wow.mp3', './intro.mp3', './Zastavka.png', './fanfare.mp3', './icons/btn_4_0.png', './icons/port_round1.png', './icons/btn_1_1.png', './icons/btn_4_2.png', './icons/rules_port.png', './icons/btn_power.png', './icons/btn_1_0.png', './icons/btn_2_0.png', './icons/port_exit.png', './icons/btn_dice1.png', './icons/port_kbd.png', './icons/btn_down.png', './icons/port_reset.png', './icons/btn_1_2.png', './icons/btn_2_2.png', './icons/port_round2.png', './icons/btn_3_1.png', './icons/btn_0_1.png', './icons/btn_5_2.png', './icons/left_full2.png', './icons/btn_3_2.png', './icons/btn_dice3.png', './icons/btn_4_1.png', './icons/port_reset1.png', './icons/btn_up.png', './icons/left_full.png', './icons/port_round3.png', './icons/btn_dice2.png', './icons/btn_2_1.png', './icons/btn_5_0.png', './icons/port_exit1.png', './icons/btn_3_0.png', './icons/btn_0_0.png', './icons/btn_0_2.png'])));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));