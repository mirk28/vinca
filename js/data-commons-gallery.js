/* Dopuna galerije: slobodni Commons snimci kao udaljeni preview (bez lokalnog fajla).
 * Klik u galeriji vodi na Commons stranicu. Ne duplirati zapise koji već imaju
 * isti commons / srcUrl u data-*.js ili data-images.js. */
(function () {
  'use strict';
  var DB = window.VINCA = window.VINCA || { sites: [], images: {} };

  var ADD = [
    {
      siteId: 'vin-005',
      finds: [{
        fid: 'vin-005-cm-a',
        title: 'Dvoglava vinčanska figurina (Gomolava)',
        type: 'antropomorfna',
        material: 'pečena zemlja',
        dating: 'neolit, vinčanska kultura',
        museum: 'Muzej Vojvodine, Novi Sad',
        commons: 'Vinca figurine 1.jpg',
        credit: 'Museum of Vojvodina / Wikimedia Commons',
        license: 'CC0',
        srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_figurine_1.jpg'
      }]
    },
    {
      siteId: 'vin-001',
      finds: [
        {
          fid: 'vin-001-cm-a',
          title: '„Gospa od Vinče" (Lady of Vinča)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Narodni muzej u Beogradu',
          commons: 'Lady of Vinca.jpg',
          credit: 'Nikola Smolenski / Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Lady_of_Vinca.jpg'
        },
        {
          fid: 'vin-001-cm-b',
          title: 'Figurina sa Belog Brda — snimak 1',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Arheološko nalazište Vinča',
          commons: 'Figurica iz Vinče 1.jpg',
          credit: 'Karolina Đukić / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurica_iz_Vin%C4%8De_1.jpg'
        },
        {
          fid: 'vin-001-cm-c',
          title: 'Figurina sa Belog Brda — snimak 2',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Arheološko nalazište Vinča',
          commons: 'Figurica iz Vinče 2.jpg',
          credit: 'Karolina Đukić / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurica_iz_Vin%C4%8De_2.jpg'
        },
        {
          fid: 'vin-001-cm-d',
          title: 'Figurina sa Belog Brda — snimak 3',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Arheološko nalazište Vinča',
          commons: 'Figurica iz Vinče 3.jpg',
          credit: 'Karolina Đukić / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurica_iz_Vin%C4%8De_3.jpg'
        },
        {
          fid: 'vin-001-cm-e',
          title: 'Figurina sa Belog Brda — snimak 4',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Arheološko nalazište Vinča',
          commons: 'Figurica iz Vinče 4.jpg',
          credit: 'Karolina Đukić / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurica_iz_Vin%C4%8De_4.jpg'
        },
        {
          fid: 'vin-001-cm-f',
          title: 'Sedeća figurina sa Belog Brda',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Narodni muzej u Beogradu',
          commons: 'Seated figure from Vinča-Belo Brdo.jpg',
          credit: 'Ethan Doyle White / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Seated_figure_from_Vin%C4%8Da-Belo_Brdo.jpg'
        },
        {
          fid: 'vin-001-cm-g',
          title: 'Sedeća vinčanska figurina (British Museum)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'kasni neolit, oko 4500–4000. p.n.e.',
          museum: 'British Museum, London',
          commons: 'Vinca clay figure 02.jpg',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_clay_figure_02.jpg'
        },
        {
          fid: 'vin-001-cm-h',
          title: 'Sedeći vinčanski idol (British Museum)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'British Museum, London',
          commons: 'Vincafigure.jpg',
          credit: 'Yak / Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vincafigure.jpg'
        },
        {
          fid: 'vin-001-cm-i',
          title: 'Vinčanski idol — Cleveland Museum of Art (1)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'oko 4500–3500. p.n.e.',
          museum: 'Cleveland Museum of Art',
          commons: 'Cultura di vinca, idolo, serbia 4500-3500 ac ca. 01.jpg',
          credit: 'Sailko / Wikimedia Commons',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cultura_di_vinca,_idolo,_serbia_4500-3500_ac_ca._01.jpg'
        },
        {
          fid: 'vin-001-cm-j',
          title: 'Vinčanski idol — Cleveland Museum of Art (2)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'oko 4500–3500. p.n.e.',
          museum: 'Cleveland Museum of Art',
          commons: 'Cultura di vinca, idolo, serbia 4500-3500 ac ca. 02.jpg',
          credit: 'Sailko / Wikimedia Commons',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cultura_di_vinca,_idolo,_serbia_4500-3500_ac_ca._02.jpg'
        }
      ]
    },
    {
      siteId: 'vin-201',
      finds: [
        {
          fid: 'vin-201-cm-a',
          title: 'Keramička figurina — Muzej Kosova (BA 2)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Ceramic figurine - National Museum of Kosovo BA 2 02.jpg',
          credit: 'CryolophosaurusEllioti / Wikimedia Commons',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_figurine_-_National_Museum_of_Kosovo_BA_2_02.jpg'
        },
        {
          fid: 'vin-201-cm-b',
          title: 'Keramička figurina — Muzej Kosova (BA 6)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Ceramic figurine - National Museum of Kosovo BA 6 02.jpg',
          credit: 'CryolophosaurusEllioti / Wikimedia Commons',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_figurine_-_National_Museum_of_Kosovo_BA_6_02.jpg'
        },
        {
          fid: 'vin-201-cm-c',
          title: 'Prozopomorfni poklopac — Muzej Kosova',
          type: 'prosopomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Kapak prozopomorf.JPG',
          credit: 'Shkurte Ramushi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Kapak_prozopomorf.JPG'
        }
      ]
    },
    {
      siteId: 'vin-019',
      finds: [{
        fid: 'vin-019-cm-a',
        title: 'Antropomorfna figurina — Narodni muzej Kraljevo',
        type: 'antropomorfna',
        material: 'pečena zemlja',
        dating: 'vinčanska kultura',
        museum: 'Narodni muzej Kraljevo',
        commons: 'Narodni muzej Kraljevo - antropomorfna figurina vinčanske kulture.jpg',
        credit: 'DjordjeMarkovic / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        srcUrl: 'https://commons.wikimedia.org/wiki/File:Narodni_muzej_Kraljevo_-_antropomorfna_figurina_vin%C4%8Danske_kulture.jpg'
      }]
    },
    {
      siteId: 'lep-001',
      finds: [
        {
          fid: 'lep-001-cm-a',
          title: 'Glava skulpture — Lepenski Vir',
          type: 'hibridna',
          material: 'rečni peščar',
          dating: 'Lepenski Vir',
          museum: 'Narodni muzej u Beogradu',
          commons: 'Lepenski Vir Head.JPG',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_Vir_Head.JPG'
        },
        {
          fid: 'lep-001-cm-b',
          title: '„Praroditeljka" — Lepenski Vir',
          type: 'hibridna',
          material: 'rečni peščar',
          dating: 'oko 7000. p.n.e.',
          museum: 'Narodni muzej u Beogradu',
          commons: 'Lepenski vir Praroditeljka (Foremother, cca 7000 BCE).jpg',
          credit: 'Petar Milošević / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_vir_Praroditeljka_(Foremother,_cca_7000_BCE).jpg'
        },
        {
          fid: 'lep-001-cm-c',
          title: 'Glava skulpture — drugi snimak',
          type: 'hibridna',
          material: 'rečni peščar',
          dating: 'Lepenski Vir',
          museum: 'Narodni muzej u Beogradu',
          commons: 'Lepenski Vir Head underexposed.jpg',
          credit: 'Mazbln / Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_Vir_Head_underexposed.jpg'
        },
        {
          fid: 'lep-001-cm-d',
          title: 'Skulptura — muzejska postavka Lepenskog Vira',
          type: 'hibridna',
          material: 'rečni peščar',
          dating: 'Lepenski Vir',
          museum: 'Muzej Lepenski Vir',
          commons: 'Lepenski Vir, muzej 14.jpg',
          credit: 'Mickey Mystique / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_Vir,_muzej_14.jpg'
        }
      ]
    },
    {
      siteId: 'cuc-001',
      finds: [
        {
          fid: 'cuc-001-cm-a',
          title: 'Muška antropomorfna figurina — Cucuteni',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'Cucuteni–Tripolje',
          museum: 'muzejske zbirke Cucuteni–Tripolje',
          commons: 'Cucuteni Clay Male Figure.jpg',
          credit: 'CristianChirita / Wikimedia Commons',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_Clay_Male_Figure.jpg'
        },
        {
          fid: 'cuc-001-cm-b',
          title: 'Cucuteni–Tripolje predmeti',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'Cucuteni–Tripolje',
          museum: 'muzejske zbirke Cucuteni–Tripolje',
          commons: 'Cucuteni 1.jpg',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_1.jpg'
        }
      ]
    },
    {
      siteId: 'zbr-003',
      finds: [
        {
          fid: 'zbr-003-cm-a',
          title: 'Cucuteni–Tripolje plastika — Kišinjev (1)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'Cucuteni–Tripolje',
          museum: 'Nacionalni muzej istorije Moldavije, Kišinjev',
          commons: 'Cucuteni IMG 3703.JPG',
          credit: 'Cristian Chirita / Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_IMG_3703.JPG'
        },
        {
          fid: 'zbr-003-cm-b',
          title: 'Cucuteni–Tripolje plastika — Kišinjev (2)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'Cucuteni–Tripolje',
          museum: 'Nacionalni muzej istorije Moldavije, Kišinjev',
          commons: 'Cucuteni IMG 3683.JPG',
          credit: 'Cristian Chirita / Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_IMG_3683.JPG'
        }
      ]
    }
  ];

  function byId(id) {
    for (var i = 0; i < DB.sites.length; i++) {
      if (DB.sites[i].id === id) return DB.sites[i];
    }
    return null;
  }

  ADD.forEach(function (block) {
    var s = byId(block.siteId);
    if (!s) return;
    s.finds = s.finds || [];
    var have = {};
    s.finds.forEach(function (f) {
      if (f.fid) have[f.fid] = 1;
      if (f.commons) have['c:' + f.commons] = 1;
    });
    block.finds.forEach(function (f) {
      if (have[f.fid] || (f.commons && have['c:' + f.commons])) return;
      s.finds.push(f);
    });
  });
})();
