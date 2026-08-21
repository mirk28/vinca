#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Preuzimanje slika sa Wikimedia Commons-a u img/<id>/, sa autorom i licencom.

Ovo je jedini alat u projektu napisan u Pythonu, i to zbog jedne stvari:
isecanja. Fotografija muzejske vitrine prikazuje deset predmeta, a katalogu
treba deset zapisa, pa se iz jedne slike moraju izrezati pojedinačni predmeti.
Alat se pokreće samo pri dopunjavanju baze, a njegov rezultat (slike i
IZVORI.txt) ide u repozitorijum, tako da `npm run check` ostaje čist Node i
GitHub Actions ne zna da Python postoji.

DVA REŽIMA

1. Pregled — šta je u kategoriji i šta je na slici:

       python tools/harvest.py --info "Category:Lepenski Vir" 400
       python tools/harvest.py --peek "Category:Starčevo Museum" 40
       python tools/harvest.py --peek-file spisak.txt

   `--info` samo ispisuje opis, autora i licencu, bez preuzimanja — trijaža
   kategorije od tri stotine fajlova traje sekunde. `--peek` uz to skida sliku u
   tmp-peek/ (nije u repozitorijumu) da se vidi šta je na njoj, jer se po nazivu
   tipa „Starčevački muzej 95.jpg" ne može znati ništa.

2. Žetva — čita spisak i skida, iseca i upisuje:

       python tools/harvest.py tools/zetva/lep-01.txt

   Red spiska (# je beleška, prazna polja su dopuštena):

       commons fajl | id | naslov | tip | isečak | materijal | datovanje | muzej | inv

   `id`      nalazište ili zbirka iz js/data-*.js — postaje ime foldera
   `tip`     ključ iz META.findtypes u js/core.js
   `isečak`  x,y,š,v u PROCENTIMA širine i visine, npr. 12,30,26,55
             prazno = cela slika. Procenti, a ne pikseli, zato što se isečak
             određuje gledanjem umanjene slike.

PRAVILA KOJA ALAT SPROVODI

Autor i licenca se NE upisuju rukom — čitaju se iz `extmetadata` sa Commons-a.
Ako licenca nije slobodna, red se odbija: nesloboda ne sme da uđe u img/.
Ponovno pokretanje ne duplira ništa — postojeći fajl sa istim imenom se
preskače.
"""

import io
import json
import os
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request

from PIL import Image

# Windows konzola je cp1252 i puca na ćirilici u nazivima fajlova.
for tok in (sys.stdout, sys.stderr):
    try:
        tok.reconfigure(encoding='utf-8', errors='replace')
    except AttributeError:
        pass

KOREN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(KOREN, 'img')
PEEK = os.path.join(KOREN, 'tmp-peek')
API = 'https://commons.wikimedia.org/w/api.php'

# Wikimedia vraća 429 na zahtev bez ovakvog zaglavlja. Naučeno na svojoj koži.
UA = ('vinca-corpus/1.0 (https://vinca.do.rs/; marko.mihajlovic@etaktiker.ch) '
      'python-urllib')

SIRINA = 1400          # duža strana preuzete izvedenice
SIRINA_PEEK = 900      # dovoljno za prepoznavanje predmeta na slici
KVALITET = 82

# Preslikavanje Commons-ove oznake licence u ključ iz META.licenses u core.js.
LICENCE = {
    'cc0': 'CC0',
    'cc by 4.0': 'CC BY 4.0',
    'cc by-sa 4.0': 'CC BY-SA 4.0',
    'cc by-sa 3.0': 'CC BY-SA 3.0',
    'cc by 3.0': 'CC BY 3.0',
    'public domain': 'javno dobro',
    'pd': 'javno dobro',
}
SLOBODNA = re.compile(r'^(cc0|cc[- ]by|public domain|pd|gfdl)', re.I)


def zahtev(url, pokusaja=5, telo_zahteva=None):
    """GET (ili POST) sa poštovanjem tuđeg servera: pauza, pa uzmicanje na 429."""
    for i in range(pokusaja):
        time.sleep(0.4)
        req = urllib.request.Request(url, data=telo_zahteva,
                                     headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(), r.headers.get('Content-Type', '')
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                time.sleep(8 * (i + 1))
                continue
            raise
    raise RuntimeError('Commons uporno odbija zahtev: ' + url)


def api(**params):
    """Upit ka API-ju. Naslovi na ćirilici u procentnom kodiranju trostruko
    narastu, pa spisak od pedeset fajlova probije dužinu adrese (HTTP 414);
    zato upit sa naslovima ide kao POST, a ne u adresi."""
    params['format'] = 'json'
    podaci = urllib.parse.urlencode(params).encode('utf-8')
    if len(podaci) > 1500:
        telo, _ = zahtev(API, telo_zahteva=podaci)
    else:
        telo, _ = zahtev(API + '?' + podaci.decode('utf-8'))
    return json.loads(telo)


def cisti(html):
    """Iz Commons-ovog HTML polja u čist tekst bez uspravne crte."""
    t = re.sub(r'<[^>]*>', ' ', html or '')
    t = (t.replace('&amp;', '&').replace('&nbsp;', ' ')
          .replace('&quot;', '"').replace('&#39;', "'"))
    t = re.sub(r'\s+', ' ', t).strip().replace('|', '/')
    # Commons ume da vrati „Unknown author Unknown author"
    if re.fullmatch(r'(unknown author\s*)+', t, re.I):
        return 'nepoznat autor'
    return t


def slug(tekst, granica=42):
    t = unicodedata.normalize('NFKD', tekst)
    t = ''.join(c for c in t if not unicodedata.combining(c))
    t = (t.replace('đ', 'dj').replace('Đ', 'Dj')
          .replace('ł', 'l').replace('ß', 'ss'))
    t = re.sub(r'[^A-Za-z0-9]+', '-', t).strip('-').lower()
    return (t[:granica].rstrip('-')) or 'predmet'


def metapodaci(nazivi):
    """extmetadata za do 50 fajlova po zahtevu."""
    out = {}
    for i in range(0, len(nazivi), 50):
        deo = nazivi[i:i + 50]
        d = api(action='query', prop='imageinfo', iiprop='extmetadata|url',
                titles='|'.join('File:' + n for n in deo))
        for str_ in (d.get('query', {}).get('pages', {}) or {}).values():
            naziv = str_['title'][len('File:'):]
            ii = (str_.get('imageinfo') or [{}])[0]
            md = ii.get('extmetadata') or {}
            def polje(k):
                return cisti(md[k]['value']) if k in md else ''
            out[naziv] = {
                'postoji': 'missing' not in str_ and bool(ii),
                'opis': polje('ImageDescription'),
                'autor': polje('Artist'),
                'licenca_txt': polje('LicenseShortName'),
                'licenca_kod': polje('License'),
            }
    return out


def licenca_kljuc(m):
    """Ključ iz META.licenses, ili None ako slika nije slobodna."""
    txt = (m['licenca_txt'] or '').strip()
    kod = (m['licenca_kod'] or '').strip()
    for izvor in (txt.lower(), kod.lower().replace('-', ' ', 1)):
        if izvor in LICENCE:
            return LICENCE[izvor]
    if SLOBODNA.match(txt) or SLOBODNA.match(kod):
        # Slobodna je, ali nije jedna od imenovanih — uslovi na stranici fajla.
        return 'slobodna'
    return None


def preuzmi(naziv, sirina):
    url = ('https://commons.wikimedia.org/wiki/Special:FilePath/' +
           urllib.parse.quote(naziv.replace(' ', '_')) + '?width=%d' % sirina)
    telo, tip = zahtev(url)
    return telo, tip


def upisi_sliku(telo, put, isecak=None, sirina=SIRINA):
    sl = Image.open(io.BytesIO(telo))
    if sl.mode not in ('RGB', 'L'):
        sl = sl.convert('RGB')
    if isecak:
        x, y, s, v = isecak
        W, V = sl.size
        kutija = (int(W * x / 100), int(V * y / 100),
                  int(W * (x + s) / 100), int(V * (y + v) / 100))
        sl = sl.crop(kutija)
    if sl.width > sirina:
        sl = sl.resize((sirina, int(sl.height * sirina / sl.width)),
                       Image.LANCZOS)
    sl.save(put, 'JPEG', quality=KVALITET, optimize=True, progressive=True)
    return os.path.getsize(put)


# ---------------------------------------------------------------- pregled

def pregled(nazivi, skini=True):
    """Ispis opisa, autora i licence; sa skini=True i preuzimanje u tmp-peek/.

    Bez preuzimanja (režim --info) prolazak kroz kategoriju od tri stotine
    fajlova traje nekoliko sekundi umesto nekoliko minuta, pa se prvo trijažira
    po opisu, a gledaju se samo one slike o kojima opis ne kaže ništa.
    """
    if skini:
        os.makedirs(PEEK, exist_ok=True)
    meta = metapodaci(nazivi)
    for redni, n in enumerate(nazivi, 1):
        m = meta.get(n)
        if not m or not m['postoji']:
            print('NEMA NA COMMONS-U  ' + n)
            continue
        put = ''
        if skini:
            # Redni broj u imenu, jer ćirilični i numerički nazivi daju isti
            # slug i tiho se prepisuju — a pregled bez svih slika je beskoristan.
            ime = '%03d-%s.jpg' % (redni, slug(os.path.splitext(n)[0], 56))
            put = os.path.join(PEEK, ime)
            if not os.path.exists(put):
                try:
                    telo, _ = preuzmi(n, SIRINA_PEEK)
                    upisi_sliku(telo, put, sirina=SIRINA_PEEK)
                except Exception as e:                  # noqa: BLE001
                    print('GRESKA  %s  %s' % (n, e))
                    continue
            put = os.path.relpath(put, KOREN)
        print('%s\n%s    opis:    %s\n    autor:   %s\n    licenca: %s  -> %s'
              % (n, ('    fajl:    %s\n' % put) if put else '',
                 m['opis'] or '(nema)', m['autor'] or '(nema)',
                 m['licenca_txt'] or '(nema)',
                 licenca_kljuc(m) or 'NIJE SLOBODNA'))


def trazi(izraz, granica, kategorije=False):
    """Pretraga Commons-a po fajlovima ili po kategorijama.

    Kategorije nisu uređene po logici predmeta nego po tome kako ih je ko
    zavodio, pa se pravi naziv („Category:Starčevački muzej") ne može pogoditi
    — mora se naći.
    """
    d = api(action='query', list='search', srsearch=izraz,
            srnamespace=14 if kategorije else 6, srlimit=min(granica, 100))
    return [t['title'] for t in d['query']['search']]


def iz_kategorije(kategorija, granica):
    nazivi, cont = [], None
    while len(nazivi) < granica:
        p = dict(action='query', list='categorymembers', cmtype='file',
                 cmlimit=min(500, granica - len(nazivi)), cmtitle=kategorija)
        if cont:
            p['cmcontinue'] = cont
        d = api(**p)
        nazivi += [m['title'][len('File:'):]
                   for m in d['query']['categorymembers']]
        cont = d.get('continue', {}).get('cmcontinue')
        if not cont:
            break
    return nazivi[:granica]


# ------------------------------------------------------------------ žetva

def procitaj_spisak(put):
    redovi = []
    with open(put, encoding='utf-8') as f:
        for i, red in enumerate(f, 1):
            t = red.strip()
            if not t or t.startswith('#'):
                continue
            p = [x.strip() for x in t.split('|')]
            p += [''] * (9 - len(p))
            commons, ident, naslov, tip, isecak, mat, dat, muzej, inv = p[:9]
            if not commons or not ident or not naslov:
                print('red %d: potrebni su commons fajl, id i naslov' % i)
                continue
            kutija = None
            if isecak:
                try:
                    kutija = tuple(float(x) for x in isecak.split(','))
                    if len(kutija) != 4:
                        raise ValueError
                except ValueError:
                    print('red %d: isečak mora biti x,y,š,v u procentima' % i)
                    continue
            redovi.append(dict(commons=commons, ident=ident, naslov=naslov,
                               tip=tip or 'antropomorfna', isecak=kutija,
                               mat=mat, dat=dat, muzej=muzej, inv=inv, red=i))
    return redovi


def zetva(put_spiska):
    redovi = procitaj_spisak(put_spiska)
    if not redovi:
        print('Spisak je prazan.')
        return 0
    meta = metapodaci(sorted({r['commons'] for r in redovi}))

    kes = {}
    dodato = bajtova = presko = 0
    odbijeno = []

    for r in redovi:
        m = meta.get(r['commons'])
        if not m or not m['postoji']:
            odbijeno.append('red %d: nema fajla „%s" na Commons-u'
                            % (r['red'], r['commons']))
            continue
        lic = licenca_kljuc(m)
        if not lic:
            odbijeno.append('red %d: „%s" nije slobodna (%s)'
                            % (r['red'], r['commons'], m['licenca_txt']))
            continue

        folder = os.path.join(IMG, r['ident'])
        os.makedirs(folder, exist_ok=True)
        izvori = os.path.join(folder, 'IZVORI.txt')
        postojeci = ''
        zauzeti = {}
        if os.path.exists(izvori):
            with open(izvori, encoding='utf-8') as f:
                postojeci = f.read()
            for red in postojeci.splitlines():
                t = red.strip()
                if not t or t.startswith('#'):
                    continue
                p = [x.strip() for x in t.split('|')]
                if len(p) >= 2:
                    zauzeti[p[0]] = p[1]

        # Ime se skraćuje na 42 znaka, pa dva naslova koja se razlikuju tek
        # posle toga („… — snimak I" i „… — snimak II") daju isto ime. Zato se
        # zauzeto ime prihvata samo ako pripada ISTOM naslovu; to je ponovno
        # pokretanje. Ako pripada drugom, dopisuje se redni broj.
        osnov = '%s-%s' % (r['ident'], slug(r['naslov']))
        ime, n = osnov + '.jpg', 2
        while ime in zauzeti and zauzeti[ime] != r['naslov']:
            ime = '%s-%d.jpg' % (osnov, n)
            n += 1
        if zauzeti.get(ime) == r['naslov']:
            presko += 1
            continue
        while os.path.exists(os.path.join(folder, ime)) and ime not in zauzeti:
            ime = '%s-%d.jpg' % (osnov, n)
            n += 1

        if r['commons'] not in kes:
            try:
                kes[r['commons']] = preuzmi(r['commons'], SIRINA)[0]
            except Exception as e:                      # noqa: BLE001
                odbijeno.append('red %d: preuzimanje „%s" nije uspelo (%s)'
                                % (r['red'], r['commons'], e))
                continue
        try:
            bajtova += upisi_sliku(kes[r['commons']],
                                   os.path.join(folder, ime), r['isecak'])
        except Exception as e:                          # noqa: BLE001
            odbijeno.append('red %d: obrada „%s" nije uspela (%s)'
                            % (r['red'], r['commons'], e))
            continue

        stranica = ('https://commons.wikimedia.org/wiki/File:' +
                    urllib.parse.quote(r['commons'].replace(' ', '_')))
        linija = ' | '.join([ime, r['naslov'], m['autor'] or 'nepoznat autor',
                             lic, stranica, r['tip'], r['mat'], r['dat'],
                             r['muzej'], r['inv']])
        with open(izvori, 'a', encoding='utf-8') as f:
            if not postojeci:
                f.write('# fajl | naslov | autor | licenca | izvor | tip | '
                        'materijal | datovanje | muzej | inv\n')
            f.write(linija + '\n')
        dodato += 1

    print('Žetva: %d slika dodato (%.1f MB), %d već postojalo.'
          % (dodato, bajtova / 1048576, presko))
    if odbijeno:
        print('Odbijeno %d redova:\n  %s' % (len(odbijeno),
                                            '\n  '.join(odbijeno)))
    return 0


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 1
    if argv[1] in ('--peek', '--info'):
        if len(argv) < 3:
            print(argv[1] + ' traži naziv kategorije')
            return 1
        granica = int(argv[3]) if len(argv) > 3 else 40
        pregled(iz_kategorije(argv[2], granica), skini=argv[1] == '--peek')
        return 0
    if argv[1] in ('--trazi', '--trazi-kat'):
        if len(argv) < 3:
            print(argv[1] + ' traži izraz za pretragu')
            return 1
        granica = int(argv[3]) if len(argv) > 3 else 50
        for t in trazi(argv[2], granica, kategorije=argv[1] == '--trazi-kat'):
            print(t)
        return 0
    if argv[1] == '--peek-file':
        with open(argv[2], encoding='utf-8') as f:
            nazivi = [l.strip() for l in f
                      if l.strip() and not l.startswith('#')]
        pregled(nazivi)
        return 0
    return zetva(argv[1])


if __name__ == '__main__':
    sys.exit(main(sys.argv))
