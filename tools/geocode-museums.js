#!/usr/bin/env node
/**
 * Geocode catalogue museum names → js/data-museums.js
 *
 * Priority: zbirka seed coords → MANUAL overrides → Nominatim search.
 * Excludes "nije objavljeno". Merges known alias pairs onto one marker.
 *
 * Usage: node tools/geocode-museums.js
 * Respects Nominatim 1 req/s. Needs network.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const UNIQUE = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'tools/_out/museums-unique.json'), 'utf8')
);

/* Display name → [lat, lon, conf?, country?] — known buildings */
const MANUAL = {
  'Muzej Kosova, Priština': [42.6629, 21.1655, 'visoka', 'Kosovo'],
  'Narodni muzej Toplice, Prokuplje': [43.2342, 21.5886, 'visoka', 'Srbija'],
  'Zavičajni muzej u Jagodini': [43.9770, 21.2610, 'visoka', 'Srbija'],
  'Cleveland Museum of Art': [41.5089, -81.6089, 'visoka', 'Sjedinjene Države'],
  'Istoričeski muzej Nova Zagora': [42.4920, 26.0120, 'visoka', 'Bugarska'],
  'Muzeul Civilizaţiei Gumelniţa, Olteniţa': [44.0860, 26.6360, 'visoka', 'Rumunija'],
  'Zbirka Platar, Kijev': [50.4500, 30.5230, 'srednja', 'Ukrajina'],
  'Muzej cucutenske eneolitske umetnosti, Piatra Neamț': [46.9278, 26.3703, 'visoka', 'Rumunija'],
  'Nacionalni muzej istorije Moldavije, Kišinjev': [47.0244, 28.8317, 'visoka', 'Moldavija'],
  'Regionalen arheologičeski muzej Varna': [43.2070, 27.9160, 'visoka', 'Bugarska'],
  'Muzeul Municipiului Bucureşti — palata Șuțu': [44.4368, 26.1025, 'visoka', 'Rumunija'],

  'Narodni muzej u Beogradu': [44.8167, 20.4600, 'visoka', 'Srbija'],
  'Muzej grada Beograda': [44.8186, 20.4514, 'visoka', 'Srbija'],
  'Muzej Vojvodine, Novi Sad': [45.2571, 19.8452, 'visoka', 'Srbija'],
  'Muzej grada Novog Sada': [45.2550, 19.8456, 'visoka', 'Srbija'],
  'Narodni muzej Niš': [43.3209, 21.8958, 'visoka', 'Srbija'],
  'Narodni muzej Leskovac': [42.9961, 21.9442, 'visoka', 'Srbija'],
  'Narodni muzej Vranje': [42.5514, 21.9003, 'visoka', 'Srbija'],
  'Narodni muzej Valjevo': [44.2702, 19.8908, 'visoka', 'Srbija'],
  'Narodni muzej Kraljevo': [43.7258, 20.6875, 'visoka', 'Srbija'],
  'Narodni muzej Kragujevac': [44.0128, 20.9114, 'visoka', 'Srbija'],
  'Narodni muzej Kruševac': [43.5836, 21.3267, 'visoka', 'Srbija'],
  'Narodni muzej Pančevo': [44.8708, 20.6403, 'visoka', 'Srbija'],
  'Narodni muzej Vršac': [45.1206, 21.3036, 'visoka', 'Srbija'],
  'Narodni muzej Zrenjanin': [45.3831, 20.3900, 'visoka', 'Srbija'],
  'Narodni muzej Šabac': [44.7550, 19.6903, 'visoka', 'Srbija'],
  'Narodni muzej Kikinda': [45.8283, 20.4653, 'visoka', 'Srbija'],
  'Narodni muzej Požarevac': [44.6211, 21.1878, 'visoka', 'Srbija'],
  'Narodni muzej Užice': [43.8586, 19.8486, 'visoka', 'Srbija'],
  'Muzej Krajine, Negotin': [44.2264, 22.5306, 'visoka', 'Srbija'],
  'Muzej Lepenski Vir, Donji Milanovac': [44.5570, 22.0265, 'visoka', 'Srbija'],
  'Muzej u Smederevskoj Palanci': [44.3647, 20.9589, 'visoka', 'Srbija'],
  'Muzej u Majdanpeku': [44.3667, 21.9333, 'srednja', 'Srbija'],
  'Muzej u Kosovskoj Mitrovici': [42.8914, 20.8660, 'srednja', 'Kosovo'],
  'Gradski muzej Subotica': [46.1003, 19.6653, 'visoka', 'Srbija'],
  'Gradski muzej Odžaci': [45.5067, 19.2619, 'srednja', 'Srbija'],
  'Zavičajni muzej Ćuprija': [43.9275, 21.3700, 'srednja', 'Srbija'],
  'Zavičajni muzej Knjaževac': [43.5661, 22.2572, 'srednja', 'Srbija'],
  'Zavičajni muzej Paraćin': [43.8606, 21.4078, 'srednja', 'Srbija'],
  'Zavičajni muzej Ruma': [45.0081, 19.8222, 'srednja', 'Srbija'],
  'Zavičajni muzej Trstenik': [43.6169, 21.0025, 'srednja', 'Srbija'],
  'Zavičajni muzej Župe, Aleksandrovac': [43.4606, 21.1514, 'srednja', 'Srbija'],
  'Zamak kulture Belimarković, Vrnjačka Banja': [43.6258, 20.8942, 'visoka', 'Srbija'],
  'Arheološki institut, Beograd': [44.8186, 20.4586, 'srednja', 'Srbija'],
  'Institut za arheologiju, Beograd': [44.8186, 20.4586, 'srednja', 'Srbija'],
  'Arheološka zbirka Filozofskog fakulteta u Beogradu': [44.8183, 20.4578, 'srednja', 'Srbija'],

  'Zemaljski muzej Bosne i Hercegovine, Sarajevo': [43.8550, 18.4028, 'visoka', 'Bosna i Hercegovina'],
  'Muzej istočne Bosne, Tuzla': [44.5381, 18.6739, 'visoka', 'Bosna i Hercegovina'],

  'Arheološki muzej u Zagrebu': [45.8111, 15.9772, 'visoka', 'Hrvatska'],
  'Institut za arheologiju, Zagreb': [45.8110, 15.9700, 'srednja', 'Hrvatska'],
  'Muzej Slavonije, Osijek': [45.5600, 18.6958, 'visoka', 'Hrvatska'],
  'Gradski muzej Vinkovci': [45.2883, 18.8047, 'visoka', 'Hrvatska'],
  'Gradski muzej Vukovar': [45.3511, 18.9997, 'visoka', 'Hrvatska'],
  'Muzej Brodskog Posavlja, Slavonski Brod': [45.1558, 18.0156, 'visoka', 'Hrvatska'],
  'Muzej vučedolske kulture, Vučedol': [45.3500, 19.0610, 'visoka', 'Hrvatska'],

  'Arheološki muzej na Makedonija, Skopje': [41.9965, 21.4315, 'visoka', 'Severna Makedonija'],
  'Narodni muzej Crne Gore': [42.3870, 18.9200, 'srednja', 'Crna Gora'],
  'Centar za konzervaciju i arheologiju Crne Gore': [42.4410, 19.2620, 'srednja', 'Crna Gora'],

  'Muzeul Național de Istorie a României, Bucureşti': [44.4314, 26.1019, 'visoka', 'Rumunija'],
  'Muzeul Municipiului Bucureşti': [44.4368, 26.1025, 'visoka', 'Rumunija'],
  'Institutul de Arheologie „Vasile Pârvan", Bucureşti': [44.4365, 26.1020, 'srednja', 'Rumunija'],
  'Muzeul Banatului, Timișoara': [45.7530, 21.2255, 'visoka', 'Rumunija'],
  'Muzeul Banatului Montan, Reșița': [45.2970, 21.8890, 'visoka', 'Rumunija'],
  'Muzeul Național de Istorie a Transilvaniei, Cluj': [46.7712, 23.5899, 'visoka', 'Rumunija'],
  'Muzeul de Istorie Națională și Arheologie Constanța': [44.1747, 28.6570, 'visoka', 'Rumunija'],
  'Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin': [44.6250, 22.6560, 'visoka', 'Rumunija'],
  'Complexul Muzeal Național Moldova, Iași': [47.1570, 27.5890, 'visoka', 'Rumunija'],
  'Complexul Muzeal „Iulian Antonescu", Bacău': [46.5670, 26.9140, 'visoka', 'Rumunija'],
  'Complexul Muzeal Național Neamț, Piatra Neamț': [46.9278, 26.3703, 'visoka', 'Rumunija'],
  'Muzeul Cucuteni, Băiceni': [47.2894, 26.9319, 'srednja', 'Rumunija'],
  'Muzeul Olteniei, Craiova': [44.3190, 23.7960, 'visoka', 'Rumunija'],
  'Muzeul Dunării de Jos, Călărași': [44.2020, 27.3300, 'visoka', 'Rumunija'],
  'Muzeul Județean Botoșani': [47.7480, 26.6620, 'visoka', 'Rumunija'],
  'Muzeul Județean Teohari Antonescu, Giurgiu': [43.9030, 25.9700, 'visoka', 'Rumunija'],
  'Muzeul Județean de Etnografie și al Regimentului de Graniță, Caransebeș': [45.4120, 22.2200, 'srednja', 'Rumunija'],
  'Muzeul Civilizației Dacice și Romane, Deva': [45.8820, 22.9050, 'visoka', 'Rumunija'],
  'Muzeul Național Secuiesc, Sfântu Gheorghe': [45.8630, 25.7880, 'visoka', 'Rumunija'],
  'Muzeul „Vasile Pârvan", Bârlad': [46.2310, 27.6690, 'visoka', 'Rumunija'],
  'Muzeul Cetatea Histria': [44.5475, 28.7747, 'visoka', 'Rumunija'],
  'Institutul de Cercetări Eco-Muzeale, Tulcea': [45.1780, 28.8030, 'visoka', 'Rumunija'],
  'Muzeul Național de Istorie a Moldovei, Chișinău': [47.0244, 28.8317, 'visoka', 'Moldavija'],

  'NAIM, Sofija': [42.6960, 23.3350, 'visoka', 'Bugarska'],
  'Arheologičeski muzej Varna': [43.2070, 27.9160, 'visoka', 'Bugarska'],
  'Regionalen arheologičeski muzej Plovdiv': [42.1460, 24.7480, 'visoka', 'Bugarska'],
  'Muzej „Neolitni žilišta", Stara Zagora': [42.4250, 25.6340, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Stara Zagora': [42.4270, 25.6345, 'visoka', 'Bugarska'],
  'Istoričeski muzej Dupnica': [42.2640, 23.1180, 'srednja', 'Bugarska'],
  'Regionalen istoričeski muzej Dobrič': [43.5720, 27.8270, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Kjustendil': [42.2830, 22.6910, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Pazardžik': [42.1920, 24.3330, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Pernik': [42.6100, 23.0300, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Ruse': [43.8480, 25.9540, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Šumen': [43.2710, 26.9240, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Targovište': [43.2460, 26.5720, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Veliko Tarnovo': [43.0820, 25.6340, 'visoka', 'Bugarska'],
  'Regionalen istoričeski muzej Vraca': [43.2100, 23.5520, 'visoka', 'Bugarska'],

  'Nacionalni muzej istorije Ukrajine, Kijev': [50.4580, 30.5160, 'visoka', 'Ukrajina'],
  'Institut arheologije NANU, Kijev': [50.4500, 30.5230, 'srednja', 'Ukrajina'],
  'Odeski arheološki muzej': [46.4850, 30.7430, 'visoka', 'Ukrajina'],
  'Černovački muzej': [48.2920, 25.9350, 'srednja', 'Ukrajina'],
  'Muzej Borščiv': [48.8020, 26.0430, 'srednja', 'Ukrajina'],
  'Muzej tripoljske kulture, Bilče-Zolote': [48.7800, 25.9800, 'srednja', 'Ukrajina'],
  'Muzej tripoljske kulture, Perejaslav': [50.0650, 31.4450, 'visoka', 'Ukrajina'],
  'Muzej u Talnom': [49.1030, 30.6970, 'srednja', 'Ukrajina'],

  'Magyar Nemzeti Múzeum, Budapest': [47.4910, 19.0620, 'visoka', 'Mađarska'],
  'Janus Pannonius Múzeum, Pécs': [46.0770, 18.2280, 'visoka', 'Mađarska'],
  'Jósa András Múzeum, Nyíregyháza': [47.9550, 21.7170, 'visoka', 'Mađarska'],
  'Munkácsy Mihály Múzeum, Békéscsaba': [46.6800, 21.1000, 'visoka', 'Mađarska'],

  'Arheološki muzej Krakov': [50.0580, 19.9400, 'visoka', 'Poljska'],
  'Arheološki muzej, Krakov': [50.0580, 19.9400, 'visoka', 'Poljska'],

  'Naturhistorisches Museum, Beč': [48.2050, 16.3600, 'visoka', 'Austrija'],
  'Naturhistorisches Museum, Wien': [48.2050, 16.3600, 'visoka', 'Austrija'],
  'Peabody Museum, Harvard': [42.3780, -71.1150, 'visoka', 'Sjedinjene Države'],
  'Deutsches Archäologisches Institut, studijska zbirka': [52.5080, 13.3700, 'srednja', 'Nemačka'],
  'Freie Universität Berlin, studijska zbirka': [52.4530, 13.2900, 'srednja', 'Nemačka'],
  'Univerzitet u Kilu, studijska zbirka': [54.3390, 10.1230, 'srednja', 'Nemačka'],
  'UCLA, studijska zbirka': [34.0690, -118.4450, 'srednja', 'Sjedinjene Države']
};

/* Names that should share one marker (canonical first). */
const ALIAS_GROUPS = [
  ['Naturhistorisches Museum, Wien', 'Naturhistorisches Museum, Beč'],
  ['Arheološki muzej Krakov', 'Arheološki muzej, Krakov'],
  ['Regionalen arheologičeski muzej Varna', 'Arheologičeski muzej Varna'],
  ['Muzeul Municipiului Bucureşti — palata Șuțu', 'Muzeul Municipiului Bucureşti'],
  ['Nacionalni muzej istorije Moldavije, Kišinjev', 'Muzeul Național de Istorie a Moldovei, Chișinău'],
  ['Arheološki institut, Beograd', 'Institut za arheologiju, Beograd']
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function nominatim(q) {
  const url =
    'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' +
    encodeURIComponent(q);
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent': 'VINCA-CORPUS/1.0 (museum geocode; educational catalogue)',
          Accept: 'application/json'
        }
      },
      (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => {
          try {
            const arr = JSON.parse(body);
            resolve(arr[0] || null);
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on('error', reject);
  });
}

function groupKey(name) {
  for (const g of ALIAS_GROUPS) {
    if (g.includes(name)) return g[0];
  }
  return name;
}

async function main() {
  const byKey = new Map();

  for (const row of UNIQUE) {
    if (/nije objavljeno/i.test(row.name)) continue;
    const key = groupKey(row.name);
    if (!byKey.has(key)) {
      byKey.set(key, {
        name: key,
        aliases: new Set([key]),
        sites: 0,
        zbirka: null
      });
    }
    const e = byKey.get(key);
    e.aliases.add(row.name);
    e.sites += row.sites;
    if (row.zbirka && !e.zbirka) e.zbirka = row.zbirka;
  }

  const museums = [];
  let n = 0;
  for (const e of [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name, 'sr'))) {
    n++;
    const id = 'mus-' + String(n).padStart(3, '0');
    let lat = null;
    let lon = null;
    let conf = 'srednja';
    let country = '';
    let source = '';

    if (e.zbirka) {
      lat = e.zbirka.lat;
      lon = e.zbirka.lon;
      conf = 'visoka';
      country = e.zbirka.country || '';
      source = 'zbirka:' + e.zbirka.id;
    }

    for (const alias of e.aliases) {
      if (MANUAL[alias]) {
        const m = MANUAL[alias];
        if (lat == null) {
          lat = m[0];
          lon = m[1];
          conf = m[2] || 'visoka';
          country = m[3] || country;
          source = 'manual';
        }
      }
    }

    if (lat == null) {
      const queries = [
        e.name,
        e.name.replace(/Studijska zbirka/i, '').trim(),
        e.name.split(',')[0]
      ];
      for (const q of queries) {
        process.stdout.write('nominatim: ' + q + ' … ');
        try {
          const hit = await nominatim(q);
          await sleep(1100);
          if (hit) {
            lat = +hit.lat;
            lon = +hit.lon;
            conf = 'srednja';
            source = 'nominatim';
            console.log(lat.toFixed(4) + ', ' + lon.toFixed(4));
            break;
          }
          console.log('miss');
        } catch (err) {
          console.log('err ' + err.message);
          await sleep(1100);
        }
      }
    }

    if (lat == null) {
      console.warn('NO COORDS: ' + e.name);
      continue;
    }

    museums.push({
      id,
      name: e.name,
      aliases: [...e.aliases].sort(),
      lat: Math.round(lat * 1e5) / 1e5,
      lon: Math.round(lon * 1e5) / 1e5,
      conf,
      country,
      sites: e.sites,
      source
    });
  }

  const outPath = path.join(ROOT, 'js', 'data-museums.js');
  const body =
    '/* MUZEJI — geokodirane ustanove iz polja museum[] u katalogu.\n' +
    ' * Poseban sloj na karti; nije nalazište. aliases poklapaju tačne stringove iz baze.\n' +
    ' * Generisano: node tools/geocode-museums.js\n' +
    ' */\n' +
    'window.VINCA_MUSEUMS = ' +
    JSON.stringify(museums, null, 2) +
    ';\n';
  fs.writeFileSync(outPath, body);
  console.log('Wrote', museums.length, 'museums →', outPath);
  console.log('sources', {
    zbirka: museums.filter((m) => m.source.startsWith('zbirka')).length,
    manual: museums.filter((m) => m.source === 'manual').length,
    nominatim: museums.filter((m) => m.source === 'nominatim').length
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
