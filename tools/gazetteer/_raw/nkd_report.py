import json, sys, collections, os
HERE = os.path.dirname(os.path.abspath(__file__))
p = os.path.join(HERE, sys.argv[1])
d = json.load(open(p, encoding='utf-8'))
cols = d['COLUMNS']
rows = d['DATA']
print('columns:', cols)
print('rows:', len(rows))
i_kat = cols.index('K_KATEGORIJA')
i_vr = cols.index('K_VR_SPOMENIKA')
print('kategorija counts:', collections.Counter(r[i_kat] for r in rows))
print('vrsta counts:', collections.Counter(r[i_vr] for r in rows))
i_coord = cols.index('K_KOORDINATE')
missing = sum(1 for r in rows if not (r[i_coord] or '').strip())
print('rows without coordinates:', missing)
