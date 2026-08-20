# VINČA-CORPUS

Interaktivna karta i katalog neolitskih figurina Balkana. Jedno nalazište je
jedan marker na karti; pojedinačni predmeti — figurine, prozopomorfni poklopci,
žrtvenici, modeli kuća, pločice sa znacima — stoje unutar zapisa o nalazištu, sa
slikom gde je slika slobodna i sa vezom ka izvoru gde nije.

Trenutno stanje baze: **119 nalazišta** u **10 država**, **7 kultura**,
**93 predmeta** u katalogu, od toga **81 sa slobodnom slikom**. Tačni brojevi
posle svake izmene stoje u [IZVESTAJ.md](IZVESTAJ.md), koji se generiše iz baze.

## Pokretanje

Aplikacija je statična — nema build koraka, nema servera, nema zavisnosti u
prikazu osim Leafleta sa CDN-a. Dovoljno je otvoriti `index.html`. Za lokalni
server:

```
npm start          # http://localhost:4173
```

Provera cele baze i prikaza:

```
npm install        # samo jsdom, za smoke test
npm run check      # lint + manifest slika + provera integriteta + smoke test
```

## Šta je gde

| Putanja | Šta radi |
| --- | --- |
| `index.html` | Skelet stranice: gornja traka, filteri, četiri prikaza, panel detalja, lightbox |
| `css/styles.css` | Cela tema; oblici markera, mreža galerije, tabele kao kartice na telefonu |
| `js/core.js` | **Shema zapisa i sva metapodatkovna definicija**: kulture, tipovi nalazišta, tipovi predmeta, opsezi obima zbirke, licence |
| `js/data-*.js` | Baza, po kulturama i regionima; svaki fajl samo dopisuje u `window.VINCA.sites` |
| `js/data-images.js` | **Generisano.** Manifest lokalnih slika iz `img/`; ne uređivati ručno |
| `js/app.js` | Karta, filteri, galerija, tabele, panel detalja, lightbox, izvoz |
| `js/translit.js` | Ćirilica/latinica sa tri sloja zaštite stranih oblika |
| `tools/build-report.js` | Provera integriteta baze i generator `IZVESTAJ.md` |
| `tools/scan-images.js` | Čita `img/`, piše `js/data-images.js` |
| `tools/check-commons.js` | Proverava da nazivi fajlova sa Commons-a stvarno postoje (traži internet) |
| `tools/smoke-test.js` | Pokreće `app.js` u jsdom-u sa Leaflet stubom i proverava prikaz |
| `img/` | Lokalne slike, po folderima nazvanim identifikatorom nalazišta — v. [img/UPUTSTVO.txt](img/UPUTSTVO.txt) |

## Obim baze

Sedam kultura. Vinčanska je jezgro; ostale su tu zato što se vinčanska plastika
ne može čitati sama — ono što je na njoj posebno vidi se jedino u poređenju.

| Ključ | Kultura | Trajanje | Prostor |
| --- | --- | --- | --- |
| `vin` | Vinča–Turdaș | 5400–4500. p.n.e. | Srbija, Banat, Erdelj, Kosovo, sever Makedonije, istočna Bosna |
| `sta` | Starčevo–Körös–Criș | 6200–5300. p.n.e. | Srbija, Vojvodina, Mađarska, Rumunija, Bosna, Hrvatska, Makedonija |
| `lep` | Lepenski Vir i đerdapski krug | 9500–5500. p.n.e. | Đerdap, srpska i rumunska obala |
| `but` | Butmir | 5100–4500. p.n.e. | centralna Bosna, Neretva |
| `ham` | Hamangia | 5250–4500. p.n.e. | Dobrudža, Rumunija i Bugarska |
| `cuc` | Cucuteni–Tripolje | 5050–3500. p.n.e. | Rumunija, Moldavija, Ukrajina |
| `kar` | Karanovo–Gumelnița–Kodžadermen | 4700–3900. p.n.e. | Bugarska, južna Rumunija |

## Shema zapisa

Puna dokumentacija polja stoji u komentaru na početku
[`js/core.js`](js/core.js). Skraćeno:

```js
{
  id: 'vin-001',                     // jedinstveno; prefiks je ključ kulture
  name: 'Vinča — Belo Brdo',         // oblik uobičajen u literaturi
  local: 'Винча — Бело брдо',        // izvorni oblik (opciono)
  culture: 'vin',                    // vin | sta | lep | but | ham | cuc | kar
  phase: 'Vinča A–D',                // lokalna periodizacija
  from: -5400, to: -4500,            // apsolutni okvir, NEGATIVNE godine
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, desna obala Dunava',
  lat: 44.7561, lon: 20.6156,
  conf: 'visoka',                    // pouzdanost UBIKACIJE, ne datovanja
  sitetype: 'naselje',               // naselje | tel | nekropola | pecina | svetiliste | ostava
  digs: 'Miloje Vasić 1908–1934; …',
  museum: ['Narodni muzej u Beogradu', '…'],
  nfig: 1200,                        // približan broj objavljenih figurina; 0 = nepoznato
  desc: 'Opis zbirke i konteksta nalaza…',
  finds: [                           // pojedinačni predmeti; OPCIONO
    {
      fid: 'vin-001-a',              // mora počinjati identifikatorom nalazišta
      title: 'Antropomorfna figurina sa maskom',
      type: 'antropomorfna',         // ključ iz META.findtypes
      material: 'pečena zemlja',
      h: 15.5,                       // visina u cm (opciono)
      dating: 'Vinča B2, oko 4800. p.n.e.',
      museum: 'Narodni muzej u Beogradu',
      inv: 'inv. 1234',              // opciono
      commons: 'Vinca figurine 1.jpg',   // naziv fajla na Commons-u, BEZ „File:"
      credit: 'Wikimedia Commons',   // OBAVEZNO
      license: 'CC BY-SA'            // OBAVEZNO, ključ iz META.licenses
    }
  ],
  src: ['Vasić, M. 1932–1936. Preistoriska Vinča I–IV', '…'],
  wiki: 'https://sr.wikipedia.org/wiki/…'   // opciono
}
```

`finds` je opciono i to je namerno. Figurina iz evropskog neolita ima na desetine
hiljada, a fotografija pod slobodnom licencom ima nekoliko stotina. Da je predmet
bio jedinica zapisa, karta bi prikazivala ne rasprostiranje plastike nego
rasprostiranje fotografa. Zato nalazište ulazi u bazu i sa samim opisom zbirke,
brojem objavljenih figurina i literaturom.

## Licencni režim slika

Pravilo je jedno i sprovodi se automatski: **nijedna slika bez polja `credit` i
`license`.** `tools/build-report.js` prekida rad i vraća izlazni kod 1 ako slika
nema autora, ako licenca nije jedan od ključeva iz `META.licenses`, ili ako
predmet sa zaštićenom licencom ipak nosi sliku.

Tri kanala:

1. **Daljinski, sa Wikimedia Commons-a.** U bazi se čuva samo naziv fajla u polju
   `commons`; aplikacija iz njega gradi i adresu slike i adresu stranice sa
   punim podacima o autoru i licenci. `npm run commons` proverava da svi ti
   fajlovi stvarno postoje.
2. **Lokalna slika** u `img/<id-nalazišta>/`, uz `IZVORI.txt` u istom folderu i
   `npm run images`. Lokalna slika ima prednost nad daljinskom, pa aplikacija
   tako radi i bez interneta. Postupak je opisan u
   [img/UPUTSTVO.txt](img/UPUTSTVO.txt).
3. **Samo veza ka izvoru**, za predmete čija je fotografija pod punom
   autorskopravnom zaštitom: `license: 'zaštićeno'` i `srcUrl` ka muzejskoj
   stranici, bez polja `commons` i `img`. Kartica u galeriji ostaje — nosi opis,
   mere, inventarski broj i vezu — jer bi baza inače prikazivala samo ono što je
   slučajno slobodno.

Da je predmet star sedam hiljada godina ne znači da je fotografija tog predmeta
slobodna. Predmet je javno dobro, fotografija je delo sa sopstvenim autorom i
sopstvenim rokom zaštite.

## Kako se dodaje nalazište

1. Otvori odgovarajući `js/data-*.js` — po kulturi i regionu — ili napravi novi i
   dopiši ga u `index.html` **pre** `js/data-images.js`.
2. Dodaj zapis po shemi iznad. Identifikator ide u nastavku niza; blokovi po
   stotinama razdvajaju regione unutar kulture (`vin-0xx` Srbija, `vin-1xx`
   Rumunija, `vin-2xx` jug i zapad).
3. Ako se u opisu poziva na drugo nalazište, navedi ga kao `(v. vin-101)` —
   `build-report.js` proverava da takav identifikator postoji.
4. Pokreni `npm run check`. Alat proverava jedinstvenost identifikatora, poznate
   ključeve kulture, tipa nalazišta i pouzdanosti, brojnost i opseg koordinata,
   red `from` < `to` unutar hronološkog obuhvata iz `core.js`, neprazna obavezna
   polja, licence svih slika i unakrsne reference — pa onda pokreće i prikaz u
   jsdom-u.
5. Ako je predmet dobio sliku sa Commons-a, pokreni i `npm run commons`.

## Preslovljavanje

Baza je pisana latinicom i puna je stranih latiničnih oblika koje
preslovljavanje ne sme da pokvari. Zato prikaz ima tri sloja zaštite, opisana u
komentaru na početku [`js/translit.js`](js/translit.js):

1. **Citatna polja ostaju latinicom u celosti** — naziv nalazišta, izvorni oblik,
   faza, iskopavanja, naziv predmeta, muzej, inventarski broj, datovanje, autor
   fotografije, licenca i bibliografija nose u DOM-u atribut `data-lat`. To je i
   uobičajena praksa srpskih naučnih izdanja.
2. **Reč koju srpska azbuka ne može da zapiše ostaje latinicom** — svaka reč sa
   `q w x y` ili sa dijakritikom van `č ć đ š ž`: Turdaș, Parța, Cernavodă,
   Tărtăria.
3. **Imenovani izuzeci** za strane reči pisane samo srpskim slovima — Cucuteni,
   Hamangia, Durankulak. Spisak `STRANE_REČI` se dopunjuje po potrebi i sam se
   dopunjuje iz polja `local` u bazi.

Uz to, rimski brojevi (Karanovo V–VI, Butmir I–III) ostaju latinicom, jer bi
inače postali „Караново В–ВИ".

Izvoz podataka u CSV, JSON i GeoJSON uvek daje latinicu, jer čita iz baze a ne iz
prikaza.

## Ograničenja

Ovo je istraživački alat, ne konačan naučni katalog. Broj figurina po nalazištu
je približan i preuzet iz objavljenih izveštaja, koji su međusobno neuporedivi po
kriterijumima — Vasić je početkom XX veka beležio plastiku zajedno sa tegovima i
kalemovima, savremene objave razdvajaju kategorije. Koordinate nisu merene na
terenu; polje `conf` kaže koliko su pouzdane. Pripisivanje predmeta fazi unutar
kulture prati objavu i nije proveravano nezavisno. Nekoliko nalazišta poznato je
samo iz rekognosciranja i pripadnost kulturi im je verovatna, ne dokazana — to
stoji u opisu zbirke. Puna metodološka napomena je u prikazu **Metodologija** u
samoj aplikaciji.

## Licenca

Tekst i podaci: CC BY 4.0. Slike: svaka pod svojom licencom, navedenom kod
predmeta i u [IZVESTAJ.md](IZVESTAJ.md).
