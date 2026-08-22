/* Dopuna galerije: slobodni Commons snimci kao udaljeni preview (bez lokalnog fajla).
 * Klik u galeriji vodi na Commons stranicu. Ne duplirati zapise koji već imaju
 * isti commons / srcUrl u data-*.js ili data-images.js. */
(function () {
  'use strict';
  var DB = window.VINCA = window.VINCA || { sites: [], images: {} };

  var ADD = [
    {
      siteId: 'vin-005',
      finds: [
        {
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
        }
      ]
    },
    {
      siteId: 'vin-001',
      finds: [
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
        },
        {
          fid: 'vin-201-cm-d',
          title: '„Boginja na tronu" — Priština (Commons)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura, kosovska varijanta',
          museum: 'Muzej Kosova, Priština',
          commons: 'Prishtina Goddess on the Throne.jpg',
          credit: 'Albinfo / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Prishtina_Goddess_on_the_Throne.jpg'
        },
        {
          fid: 'vin-201-cm-e',
          title: '„Boginja na tronu" — drugi snimak',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura, kosovska varijanta',
          museum: 'Muzej Kosova, Priština',
          commons: 'Goddess on throne.JPG',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Goddess_on_throne.JPG'
        },
        {
          fid: 'vin-201-cm-f',
          title: 'Antropomorfne figurine — Muzej Kosova',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Figurine antropomorfe 1.JPG',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurine_antropomorfe_1.JPG'
        },
        {
          fid: 'vin-201-cm-g',
          title: 'Glava „Boginje" — Muzej Kosova',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Figure antropomorfe-koke e hyjneshes.JPG',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figure_antropomorfe-koke_e_hyjneshes.JPG'
        }
      ]
    },
    {
      siteId: 'vin-019',
      finds: [
        {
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
        },
        {
          fid: 'vin-019-cm-b',
          title: 'Figurina sa Divljeg polja — Commons snimak',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Narodni muzej Kraljevo',
          commons: 'Figurine Divlje Polje.jpg',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurine_Divlje_Polje.jpg'
        },
        {
          fid: 'vin-019-cm-c',
          title: 'Antropomorfna figurina — pečena zemlja (Kraljevo)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Narodni muzej Kraljevo',
          commons: 'Narodni muzej Kraljevo - antropomorfna figurina od pečene zemlje, vinčanska kultura.jpg',
          credit: 'DjordjeMarkovic / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Narodni_muzej_Kraljevo_-_antropomorfna_figurina_od_pe%C4%8Dene_zemlje,_vin%C4%8Danska_kultura.jpg'
        },
        {
          fid: 'vin-019-cm-d',
          title: 'Antropomorfna figurina — IV milenijum p.n.e. (Kraljevo)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura, IV milenijum p.n.e.',
          museum: 'Narodni muzej Kraljevo',
          commons: 'Narodni muzej Kraljevo - antropomorfna figurina, pečena zemlja, vinčanska kultura, IV milenijum p.n.e.jpg',
          credit: 'DjordjeMarkovic / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Narodni_muzej_Kraljevo_-_antropomorfna_figurina,_pe%C4%8Dena_zemlja,_vin%C4%8Danska_kultura,_IV_milenijum_p.n.e.jpg'
        },
        {
          fid: 'vin-019-cm-e',
          title: 'Antropomorfna figurina — pečena zemlja (Kraljevo 2)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Narodni muzej Kraljevo',
          commons: 'Narodni muzej Kraljevo - antropomorfna figurina, pečena zemlja, vinčanska kultura.jpg',
          credit: 'DjordjeMarkovic / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Narodni_muzej_Kraljevo_-_antropomorfna_figurina,_pe%C4%8Dena_zemlja,_vin%C4%8Danska_kultura.jpg'
        },
        {
          fid: 'vin-019-cm-f',
          title: 'Antropomorfna figurina (Kraljevo 3)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Narodni muzej Kraljevo',
          commons: 'Narodni muzej Kraljevo - antropomorfna figurina, vinčanska kultura.jpg',
          credit: 'DjordjeMarkovic / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Narodni_muzej_Kraljevo_-_antropomorfna_figurina,_vin%C4%8Danska_kultura.jpg'
        }
      ]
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
    },
    {
      siteId: 'zbr-011',
      finds: [
        {
          fid: 'zbr-011-cm-a',
          title: 'Vinčanska figurina — Muzej grada Novog Sada',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'neolit, vinčanska kultura',
          museum: 'Muzej grada Novog Sada',
          commons: 'Muzej grada Novog Sada - figurine, neolit, vinčanska kultura.jpg',
          credit: 'DjordjeMarkovic / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Muzej_grada_Novog_Sada_-_figurine,_neolit,_vin%C4%8Danska_kultura.jpg'
        }
      ]
    },
    {
      siteId: 'vin-001',
      finds: [
        {
          fid: 'vin-001-cm-x01',
          title: 'München-Lehel Archäologische Staatssammlung Vinča-Idol 700',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'München-Lehel Archäologische Staatssammlung Vinča-Idol 700.jpg',
          credit: 'GFreihalter',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:M%C3%BCnchen-Lehel_Arch%C3%A4ologische_Staatssammlung_Vin%C4%8Da-Idol_700.jpg'
        },
        {
          fid: 'vin-001-cm-x02',
          title: 'Vinca clay figure',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Vinca clay figure 2010-08-01.jpg',
          credit: 'Unknown artistUnknown artist',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_clay_figure_2010-08-01.jpg'
        }
      ]
    },
    {
      siteId: 'vin-201',
      finds: [
        {
          fid: 'vin-201-cm-x01',
          title: 'Hyjnesha dhe artefakte tjera',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha dhe artefakte tjera.JPG',
          credit: 'MeritaKoqi',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_dhe_artefakte_tjera.JPG'
        },
        {
          fid: 'vin-201-cm-x02',
          title: 'Hyjnesha muze',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha muze.jpg',
          credit: 'Arbenllapashtica',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_muze.jpg'
        },
        {
          fid: 'vin-201-cm-x03',
          title: 'Hyjnesha në fron 2',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha në fron 2.jpg',
          credit: 'Arben Llapashtica',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_n%C3%AB_fron_2.jpg'
        },
        {
          fid: 'vin-201-cm-x04',
          title: 'HYJNESHA NE FRON PHOTO ARBEN LLAPASHTICA',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'HYJNESHA NE FRON PHOTO ARBEN LLAPASHTICA.jpg',
          credit: 'Arbenllapashtica',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:HYJNESHA_NE_FRON_PHOTO_ARBEN_LLAPASHTICA.jpg'
        },
        {
          fid: 'vin-201-cm-x05',
          title: 'Hyjnesha ne fron-Koka',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha ne fron-Koka.JPG',
          credit: 'Shkurte ramushi',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_fron-Koka.JPG'
        },
        {
          fid: 'vin-201-cm-x06',
          title: 'Hyjnesha ne fron-profil',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha ne fron-profil.JPG',
          credit: 'Shkurte ramushi',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_fron-profil.JPG'
        },
        {
          fid: 'vin-201-cm-x07',
          title: 'Hyjnesha ne Fron, Muzeu i Kosoves',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha ne Fron, Muzeu i Kosoves.JPG',
          credit: 'Lulzimmakolli',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_Fron%2C_Muzeu_i_Kosoves.JPG'
        },
        {
          fid: 'vin-201-cm-x08',
          title: 'Hyjnesha ne fron',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha ne fron.JPG',
          credit: 'Shkurte ramushi',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_fron.JPG'
        },
        {
          fid: 'vin-201-cm-x09',
          title: 'Hyjnesha',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Hyjnesha.JPG',
          credit: 'MeritaKoqi',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha.JPG'
        },
        {
          fid: 'vin-201-cm-x10',
          title: 'Ne fron Hyjnesha',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Ne fron Hyjnesha.JPG',
          credit: 'Ardianlumi',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ne_fron_Hyjnesha.JPG'
        }
      ]
    },
    {
      siteId: 'vin-205',
      finds: [
        {
          fid: 'vin-205-cm-x01',
          title: 'Kilia type idol heads, Kulaksızlar, Akhisar, Manisa (Akhisar Museum)',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Kilia type idol heads, Kulaksızlar, Akhisar, Manisa (Akhisar Museum).jpg',
          credit: 'Pragdon',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Kilia_type_idol_heads%2C_Kulaks%C4%B1zlar%2C_Akhisar%2C_Manisa_(Akhisar_Museum).jpg'
        }
      ]
    },
    {
      siteId: 'vin-538',
      finds: [
        {
          fid: 'vin-538-cm-x01',
          title: 'Idol, Mali Akač',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Idol, Mali Akač.jpg',
          credit: 'Dušan Marinković',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Idol%2C_Mali_Aka%C4%8D.jpg'
        }
      ]
    },
    {
      siteId: 'vin-8294',
      finds: [
        {
          fid: 'vin-8294-cm-x01',
          title: 'Female stone idol from Khinisli',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Female stone idol from Khinisli.jpg',
          credit: 'Urek Meniashvili',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Female_stone_idol_from_Khinisli.jpg'
        }
      ]
    },
    {
      siteId: 'vuc-001',
      finds: [
        {
          fid: 'vuc-001-cm-x01',
          title: 'Golubica',
          type: 'zoomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Golubica.jpg',
          credit: 'Zeljko',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Golubica.jpg'
        }
      ]
    },
    {
      siteId: 'zbr-014',
      finds: [
        {
          fid: 'zbr-014-cm-x01',
          title: 'AST6 Limba Neolithic clay figurine - c0335cb94158444b9a201b7e6929f0b5',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'AST6 Limba Neolithic clay figurine - c0335cb94158444b9a201b7e6929f0b5.jpg',
          credit: 'Calin Suteu',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:AST6_Limba_Neolithic_clay_figurine_-_c0335cb94158444b9a201b7e6929f0b5.jpg'
        },
        {
          fid: 'zbr-014-cm-x02',
          title: 'Metal idol-standard depicting master of animals 9th-8th century BCE, Luristan, British Museum',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Metal idol-standard depicting master of animals 9th-8th century BCE, Luristan, British Museum.jpg',
          credit: 'SpeakingArch',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Metal_idol-standard_depicting_master_of_animals_9th-8th_century_BCE%2C_Luristan%2C_British_Museum.jpg'
        },
        {
          fid: 'zbr-014-cm-x03',
          title: 'Metal idol-standard depicting master of animals, 9th-8th century BCE, Luristan, British Museum',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Metal idol-standard depicting master of animals, 9th-8th century BCE, Luristan, British Museum.jpg',
          credit: 'SpeakingArch',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Metal_idol-standard_depicting_master_of_animals%2C_9th-8th_century_BCE%2C_Luristan%2C_British_Museum.jpg'
        },
        {
          fid: 'zbr-014-cm-x05',
          title: 'Treelike idol - Itkul culture - State Historical Museum of the Southern Urals',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Treelike idol - Itkul culture - State Historical Museum of the Southern Urals.jpg',
          credit: 'Лапоть',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Treelike_idol_-_Itkul_culture_-_State_Historical_Museum_of_the_Southern_Urals.jpg'
        },
        {
          fid: 'zbr-014-cm-x06',
          title: 'Promachon-Topolnica-idol-PhaseI-Building2',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: 'Promachon-Topolnica-idol-PhaseI-Building2.jpg',
          credit: 'Vajsov',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Promachon-Topolnica-idol-PhaseI-Building2.jpg'
        }
      ]
    },
    {
      siteId: 'vin-001',
      finds: [
        {
          fid: 'vin-001-cm-x01',
          title: 'Vinčanski idol — Archäologische Staatssammlung München',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Archäologische Staatssammlung, München',
          commons: 'München-Lehel Archäologische Staatssammlung Vinča-Idol 700.jpg',
          credit: 'GFreihalter / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:M%C3%BCnchen-Lehel_Arch%C3%A4ologische_Staatssammlung_Vin%C4%8Da-Idol_700.jpg'
        },
        {
          fid: 'vin-001-cm-x02',
          title: 'Vinčanska figurina od gline',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: '',
          commons: 'Vinca clay figure 2010-08-01.jpg',
          credit: 'Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_clay_figure_2010-08-01.jpg'
        }
      ]
    },
    {
      siteId: 'vin-201',
      finds: [
        {
          fid: 'vin-201-cm-x01',
          title: '„Boginja na tronu" i artefakti',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha dhe artefakte tjera.JPG',
          credit: 'MeritaKoqi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_dhe_artefakte_tjera.JPG'
        },
        {
          fid: 'vin-201-cm-x02',
          title: '„Boginja na tronu" — muzejski snimak',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha muze.jpg',
          credit: 'Arbenllapashtica / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_muze.jpg'
        },
        {
          fid: 'vin-201-cm-x03',
          title: '„Boginja na tronu" — snimak 2',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha në fron 2.jpg',
          credit: 'Arben Llapashtica / Wikimedia Commons',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_n%C3%AB_fron_2.jpg'
        },
        {
          fid: 'vin-201-cm-x04',
          title: '„Boginja na tronu" — Arben Llapashtica',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'HYJNESHA NE FRON PHOTO ARBEN LLAPASHTICA.jpg',
          credit: 'Arbenllapashtica / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:HYJNESHA_NE_FRON_PHOTO_ARBEN_LLAPASHTICA.jpg'
        },
        {
          fid: 'vin-201-cm-x05',
          title: '„Boginja na tronu" — glava',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha ne fron-Koka.JPG',
          credit: 'Shkurte ramushi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_fron-Koka.JPG'
        },
        {
          fid: 'vin-201-cm-x06',
          title: '„Boginja na tronu" — profil',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha ne fron-profil.JPG',
          credit: 'Shkurte ramushi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_fron-profil.JPG'
        },
        {
          fid: 'vin-201-cm-x07',
          title: '„Boginja na tronu" — Muzej Kosova',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha ne Fron, Muzeu i Kosoves.JPG',
          credit: 'Lulzimmakolli / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_Fron%2C_Muzeu_i_Kosoves.JPG'
        },
        {
          fid: 'vin-201-cm-x08',
          title: '„Boginja na tronu"',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha ne fron.JPG',
          credit: 'Shkurte ramushi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_ne_fron.JPG'
        },
        {
          fid: 'vin-201-cm-x09',
          title: 'Hyjnesha',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Hyjnesha.JPG',
          credit: 'MeritaKoqi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha.JPG'
        },
        {
          fid: 'vin-201-cm-x10',
          title: '„Boginja na tronu" — ne fron',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Ne fron Hyjnesha.JPG',
          credit: 'Ardianlumi / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ne_fron_Hyjnesha.JPG'
        },
        {
          fid: 'vin-201-cm-x11',
          title: '„Boginja na tronu" — isečak',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: 'Muzej Kosova, Priština',
          commons: 'Prishtina Goddess on the Throne (cropped).jpg',
          credit: 'Albinfo / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Prishtina_Goddess_on_the_Throne_(cropped).jpg'
        }
      ]
    },
    {
      siteId: 'vuc-001',
      finds: [
        {
          fid: 'vuc-001-cm-x01',
          title: 'Vučedolska golubica',
          type: 'zoomorfna',
          material: 'pečena zemlja',
          dating: 'vučedolska kultura',
          museum: '',
          commons: 'Golubica.jpg',
          credit: 'Zeljko / Wikimedia Commons',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Golubica.jpg'
        }
      ]
    },
    {
      siteId: 'zbr-014',
      finds: [
        {
          fid: 'zbr-014-cm-x01',
          title: 'Idol — Promachon–Topolnica',
          type: 'antropomorfna',
          material: 'pečena zemlja',
          dating: 'vinčanska kultura',
          museum: '',
          commons: 'Promachon-Topolnica-idol-PhaseI-Building2.jpg',
          credit: 'Vajsov / Wikimedia Commons',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Promachon-Topolnica-idol-PhaseI-Building2.jpg'
        }
      ]
    },
    {
      siteId: 'cuc-001',
      finds: [
        {
          fid: 'cuc-001-cm-d001',
          title: '02022 1115 Cucuteni–Trypillia and Lipitsa ceramic vessels, Podolian Upland, Dniester–Carpathian region',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: '02022 1115 Cucuteni–Trypillia and Lipitsa ceramic vessels, Podolian Upland, Dniester–Carpathian region.jpg',
          credit: 'Silar',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:02022_1115_Cucuteni%E2%80%93Trypillia_and_Lipitsa_ceramic_vessels%2C_Podolian_Upland%2C_Dniester%E2%80%93Carpathian_region.jpg'
        },
        {
          fid: 'cuc-001-cm-d002',
          title: 'Cucuteni culture ceramic \'stand\'',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Cucuteni culture ceramic \'stand\'.png',
          credit: 'Tomasz J. Chmielewski, Judit P. Barna, Jovan Koledin, Adela Kovacs, Dragan Milanović Photo after Preoteasa 2023',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_culture_ceramic_\'stand\'.png'
        },
        {
          fid: 'cuc-001-cm-d003',
          title: '02022 1117 Cucuteni–Trypillia and Lipitsa ceramic vessels, Podolian Upland, Dniester–Carpathian region',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: '02022 1117 Cucuteni–Trypillia and Lipitsa ceramic vessels, Podolian Upland, Dniester–Carpathian region.jpg',
          credit: 'Silar',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:02022_1117_Cucuteni%E2%80%93Trypillia_and_Lipitsa_ceramic_vessels%2C_Podolian_Upland%2C_Dniester%E2%80%93Carpathian_region.jpg'
        },
        {
          fid: 'cuc-001-cm-d004',
          title: 'Two painted pottery jar. Cucuteni-Tripolje culture. Neues Museum',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Two painted pottery jar. Cucuteni-Tripolje culture. Neues Museum.jpg',
          credit: 'Ismoon (talk)',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Two_painted_pottery_jar._Cucuteni-Tripolje_culture._Neues_Museum.jpg'
        }
      ]
    },
    {
      siteId: 'cuc-013',
      finds: [
        {
          fid: 'cuc-013-cm-d001',
          title: 'TrypillianPottery',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'TrypillianPottery.JPG',
          credit: 'Luba Petrusha, uploaded to English Wikipedia using the handle Lubap; uploaded to Commons by Janmad',
          license: 'CC BY-SA',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:TrypillianPottery.JPG'
        }
      ]
    },
    {
      siteId: 'ham-001',
      finds: [
        {
          fid: 'ham-001-cm-d001',
          title: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda - no bg',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda - no bg.png',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_%26_The_Sitting_Woman_of_Cernavoda_-_no_bg.png'
        },
        {
          fid: 'ham-001-cm-d002',
          title: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda - white bg',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda - white bg.jpg',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_%26_The_Sitting_Woman_of_Cernavoda_-_white_bg.jpg'
        },
        {
          fid: 'ham-001-cm-d003',
          title: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda img 02',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda img 02.jpg',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_%26_The_Sitting_Woman_of_Cernavoda_img_02.jpg'
        },
        {
          fid: 'ham-001-cm-d004',
          title: 'Bucharest - The Sitting Woman of Cernavoda - no bg',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Sitting Woman of Cernavoda - no bg.png',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Sitting_Woman_of_Cernavoda_-_no_bg.png'
        },
        {
          fid: 'ham-001-cm-d005',
          title: 'Bucharest - The Sitting Woman of Cernavoda - white bg',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Sitting Woman of Cernavoda - white bg.jpg',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Sitting_Woman_of_Cernavoda_-_white_bg.jpg'
        }
      ]
    },
    {
      siteId: 'vin-001',
      finds: [
        {
          fid: 'vin-001-cm-d002',
          title: 'Vinca pottery 1a',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vinca pottery 1a.jpg',
          credit: 'Sanja2509',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_pottery_1a.jpg'
        },
        {
          fid: 'vin-001-cm-d003',
          title: 'Vinca vessel',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vinca vessel.png',
          credit: 'Nikola Smolenski',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_vessel.png'
        },
        {
          fid: 'vin-001-cm-d005',
          title: 'Vinca ceramics 1d',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vinca ceramics 1d.jpg',
          credit: 'Sanja2509',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_ceramics_1d.jpg'
        },
        {
          fid: 'vin-001-cm-d006',
          title: 'Vinca ceramics 1e',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vinca ceramics 1e.jpg',
          credit: 'Sanja2509',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_ceramics_1e.jpg'
        }
      ]
    },
    {
      siteId: 'vin-102',
      finds: [
        {
          fid: 'vin-102-cm-d001',
          title: 'Tartaria amulet retouched',
          type: 'simbol',
          material: '',
          dating: '',
          museum: '',
          commons: 'Tartaria amulet retouched.PNG',
          credit: 'Unknown authorUnknown author',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Tartaria_amulet_retouched.PNG'
        },
        {
          fid: 'vin-102-cm-d002',
          title: 'Tartaria amulet',
          type: 'simbol',
          material: '',
          dating: '',
          museum: '',
          commons: 'Tartaria amulet.png',
          credit: 'Nikola Smolenski',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Tartaria_amulet.png'
        },
        {
          fid: 'vin-102-cm-d003',
          title: 'Tărtăria Amulet Tablet',
          type: 'simbol',
          material: '',
          dating: '',
          museum: '',
          commons: 'Tărtăria Amulet Tablet.png',
          credit: 'FlorinCB',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:T%C4%83rt%C4%83ria_Amulet_Tablet.png'
        },
        {
          fid: 'vin-102-cm-d004',
          title: 'Tărtăria Amulet',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Tărtăria Amulet.png',
          credit: 'FlorinCB',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:T%C4%83rt%C4%83ria_Amulet.png'
        }
      ]
    },
    {
      siteId: 'zbr-014',
      finds: [
        {
          fid: 'zbr-014-cm-d001',
          title: 'Gradeshnitsa Tablet',
          type: 'simbol',
          material: '',
          dating: '',
          museum: '',
          commons: 'Gradeshnitsa Tablet.jpg',
          credit: 'Unknown authorUnknown author',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Gradeshnitsa_Tablet.jpg'
        },
        {
          fid: 'zbr-014-cm-d002',
          title: 'Vratsa-history-museum-Gradeshnitsa-tablet-back',
          type: 'simbol',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vratsa-history-museum-Gradeshnitsa-tablet-back.jpg',
          credit: 'Vassia Atanassova - Spiritia',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vratsa-history-museum-Gradeshnitsa-tablet-back.jpg'
        },
        {
          fid: 'zbr-014-cm-d003',
          title: 'Vratsa-history-museum-Gradeshnitsa-tablet-face',
          type: 'simbol',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vratsa-history-museum-Gradeshnitsa-tablet-face.jpg',
          credit: 'Vassia Atanassova - Spiritia',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vratsa-history-museum-Gradeshnitsa-tablet-face.jpg'
        }
      ]
    },
    {
      siteId: 'vuc-001',
      finds: [
        {
          fid: 'vuc-001-cm-d001',
          title: 'Signs on Vucedol pottery 2',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Signs on Vucedol pottery 2.png',
          credit: 'Aleksandar Durman',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Signs_on_Vucedol_pottery_2.png'
        },
        {
          fid: 'vuc-001-cm-d003',
          title: 'Stone axe with gold cap - Museums and Galleries of Podgorica 1553',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Stone axe with gold cap - Museums and Galleries of Podgorica 1553.jpg',
          credit: 'CryolophosaurusEllioti',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Stone_axe_with_gold_cap_-_Museums_and_Galleries_of_Podgorica_1553.jpg'
        }
      ]
    },
    {
      siteId: 'zbr-014',
      finds: [
        {
          fid: 'zbr-014-cm-d001',
          title: 'Prosopomorf',
          type: 'prosopomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Prosopomorf.jpg',
          credit: 'Wikimedia Commons',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Prosopomorf.jpg'
        }
      ]
    },
    {
      siteId: 'cuc-001',
      finds: [
        {
          fid: 'cuc-001-cm-d001',
          title: 'Cucuteni culture ceramic \'stand\'',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Cucuteni culture ceramic \'stand\'.png',
          credit: 'Tomasz J. Chmielewski, Judit P. Barna, Jovan Koledin, Adela Kovacs, Dragan Milanović Photo after Preoteasa 2023',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_culture_ceramic_\'stand\'.png'
        },
        {
          fid: 'cuc-001-cm-d003',
          title: '2007 Artefacts of the Cucuteni-Ariușd-Tripolie culture',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: '2007 Artefacts of the Cucuteni-Ariușd-Tripolie culture.jpg',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:2007_Artefacts_of_the_Cucuteni-Ariu%C8%99d-Tripolie_culture.jpg'
        },
        {
          fid: 'cuc-001-cm-d004',
          title: 'CooperartefactsCucuteni',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CooperartefactsCucuteni.JPG',
          credit: 'CristianChirita',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CooperartefactsCucuteni.JPG'
        },
        {
          fid: 'cuc-001-cm-d005',
          title: 'Cucuteni altar IMG 3686',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Cucuteni altar IMG 3686.JPG',
          credit: 'Cristian Chirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_altar_IMG_3686.JPG'
        },
        {
          fid: 'cuc-001-cm-d006',
          title: 'Ceramic vessel - Neamț County Museum Complex 20276',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramic vessel - Neamț County Museum Complex 20276.jpg',
          credit: 'CryolophosaurusEllioti',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_vessel_-_Neam%C8%9B_County_Museum_Complex_20276.jpg'
        },
        {
          fid: 'cuc-001-cm-d009',
          title: 'MuzeuldeistorienaturalavienaCucutenitripolieartefacts',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'MuzeuldeistorienaturalavienaCucutenitripolieartefacts.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:MuzeuldeistorienaturalavienaCucutenitripolieartefacts.JPG'
        },
        {
          fid: 'cuc-001-cm-d010',
          title: 'Neolithic Pottery (28650540752)',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Neolithic Pottery (28650540752).jpg',
          credit: 'Gary Todd from Xinzheng, China',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Neolithic_Pottery_(28650540752).jpg'
        },
        {
          fid: 'cuc-001-cm-d011',
          title: 'Neolithic Pottery (28650540142)',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Neolithic Pottery (28650540142).jpg',
          credit: 'Gary Todd from Xinzheng, China',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Neolithic_Pottery_(28650540142).jpg'
        },
        {
          fid: 'cuc-001-cm-d012',
          title: 'Neolithic Pottery (28650520472)',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Neolithic Pottery (28650520472).jpg',
          credit: 'Gary Todd from Xinzheng, China',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Neolithic_Pottery_(28650520472).jpg'
        },
        {
          fid: 'cuc-001-cm-d013',
          title: 'Goddess figurine with Tattoos',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Goddess figurine with Tattoos.jpg',
          credit: 'Ann Longmore-Etheridge',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Goddess_figurine_with_Tattoos.jpg'
        },
        {
          fid: 'cuc-001-cm-d014',
          title: 'Group of ceramic figure, some seated - Neamț County Museum Complex 10691, 10703, 10095-10113, 10115-10128',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Group of ceramic figure, some seated - Neamț County Museum Complex 10691, 10703, 10095-10113, 10115-10128.jpg',
          credit: 'CryolophosaurusEllioti',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Group_of_ceramic_figure%2C_some_seated_-_Neam%C8%9B_County_Museum_Complex_10691%2C_10703%2C_10095-10113%2C_10115-10128.jpg'
        },
        {
          fid: 'cuc-001-cm-d015',
          title: 'NHM - Menschenfiguren aus Sipinci, 1890 ausgegraben (01)',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'NHM - Menschenfiguren aus Sipinci, 1890 ausgegraben (01).jpg',
          credit: 'NearEMPTiness',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:NHM_-_Menschenfiguren_aus_Sipinci%2C_1890_ausgegraben_(01).jpg'
        },
        {
          fid: 'cuc-001-cm-d016',
          title: 'CucuteniAltarModel',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniAltarModel.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniAltarModel.JPG'
        },
        {
          fid: 'cuc-001-cm-d017',
          title: 'AltarCucuteni',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'AltarCucuteni.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:AltarCucuteni.JPG'
        },
        {
          fid: 'cuc-001-cm-d018',
          title: 'CucuteniArtefact',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniArtefact.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniArtefact.JPG'
        },
        {
          fid: 'cuc-001-cm-d019',
          title: 'ReprezentareAntropomorficaCucuteni',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'ReprezentareAntropomorficaCucuteni.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:ReprezentareAntropomorficaCucuteni.JPG'
        },
        {
          fid: 'cuc-001-cm-d020',
          title: 'Idole de Cucuténie Chevrons 1',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Idole de Cucuténie Chevrons 1.jpg',
          credit: 'Selmoval',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Idole_de_Cucut%C3%A9nie_Chevrons_1.jpg'
        },
        {
          fid: 'cuc-001-cm-d021',
          title: 'Idole de Cucuténie Chevrons 2',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Idole de Cucuténie Chevrons 2.jpg',
          credit: 'Selmoval',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Idole_de_Cucut%C3%A9nie_Chevrons_2.jpg'
        },
        {
          fid: 'cuc-001-cm-d022',
          title: 'Idole de Cucuténie Chevrons 3',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Idole de Cucuténie Chevrons 3.jpg',
          credit: 'Selmoval',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Idole_de_Cucut%C3%A9nie_Chevrons_3.jpg'
        },
        {
          fid: 'cuc-001-cm-d023',
          title: 'VasantropomorficCucuteni',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'VasantropomorficCucuteni.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:VasantropomorficCucuteni.JPG'
        },
        {
          fid: 'cuc-001-cm-d024',
          title: 'BoianCulturePottery',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'BoianCulturePottery.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:BoianCulturePottery.JPG'
        },
        {
          fid: 'cuc-001-cm-d025',
          title: 'Ceramicaantopomorficagumelnita2',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramicaantopomorficagumelnita2.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramicaantopomorficagumelnita2.JPG'
        },
        {
          fid: 'cuc-001-cm-d026',
          title: 'Ceramicaantropomorficagumenita1',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramicaantropomorficagumenita1.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramicaantropomorficagumenita1.JPG'
        },
        {
          fid: 'cuc-001-cm-d027',
          title: 'CucuteniTypicalCeramic',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniTypicalCeramic.jpg',
          credit: 'CristianChirita',
          license: 'CC BY 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniTypicalCeramic.jpg'
        },
        {
          fid: 'cuc-001-cm-d028',
          title: 'CucuteniLatePeriodClayFigure',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniLatePeriodClayFigure.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniLatePeriodClayFigure.JPG'
        },
        {
          fid: 'cuc-001-cm-d029',
          title: 'CuCutenipottery7',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CuCutenipottery7.JPG',
          credit: 'CristianChirita',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CuCutenipottery7.JPG'
        },
        {
          fid: 'cuc-001-cm-d030',
          title: 'CucuteniPottery6',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniPottery6.jpg',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniPottery6.jpg'
        },
        {
          fid: 'cuc-001-cm-d031',
          title: 'CucuteniPottery5',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniPottery5.jpg',
          credit: 'CristianChirita',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniPottery5.jpg'
        },
        {
          fid: 'cuc-001-cm-d032',
          title: 'Cucutenimalefigure',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Cucutenimalefigure.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucutenimalefigure.JPG'
        },
        {
          fid: 'cuc-001-cm-d033',
          title: 'CucuteniPottery111',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniPottery111.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniPottery111.JPG'
        },
        {
          fid: 'cuc-001-cm-d034',
          title: 'CucuteniOmegaPottery',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'CucuteniOmegaPottery.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniOmegaPottery.JPG'
        },
        {
          fid: 'cuc-001-cm-d035',
          title: 'ZoomophicpotteryCucuteniPN',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'ZoomophicpotteryCucuteniPN.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:ZoomophicpotteryCucuteniPN.JPG'
        },
        {
          fid: 'cuc-001-cm-d036',
          title: 'Reprezentareantropomorficagumelnitza2',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Reprezentareantropomorficagumelnitza2.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Reprezentareantropomorficagumelnitza2.JPG'
        },
        {
          fid: 'cuc-001-cm-d037',
          title: 'Reprezentareantropomorfagumelnita',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Reprezentareantropomorfagumelnita.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Reprezentareantropomorfagumelnita.JPG'
        },
        {
          fid: 'cuc-001-cm-d038',
          title: 'Reprezentareantropomorficagumelnita3',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Reprezentareantropomorficagumelnita3.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Reprezentareantropomorficagumelnita3.JPG'
        }
      ]
    },
    {
      siteId: 'ham-001',
      finds: [
        {
          fid: 'ham-001-cm-d001',
          title: 'Thinkerofhamangia',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Thinkerofhamangia.jpg',
          credit: 'RS.ro',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Thinkerofhamangia.jpg'
        },
        {
          fid: 'ham-001-cm-d002',
          title: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda img 01',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker & The Sitting Woman of Cernavoda img 01.jpg',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_%26_The_Sitting_Woman_of_Cernavoda_img_01.jpg'
        },
        {
          fid: 'ham-001-cm-d003',
          title: 'Bucharest - The Thinker of Cernavoda - white bg',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker of Cernavoda - white bg.jpg',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_of_Cernavoda_-_white_bg.jpg'
        },
        {
          fid: 'ham-001-cm-d004',
          title: 'Bucharest - The Thinker of Cernavoda - img',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker of Cernavoda - img.jpg',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_of_Cernavoda_-_img.jpg'
        },
        {
          fid: 'ham-001-cm-d005',
          title: 'Bucharest - The Thinker of Cernavoda - no bg',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Bucharest - The Thinker of Cernavoda - no bg.png',
          credit: 'Chainwit.',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_of_Cernavoda_-_no_bg.png'
        }
      ]
    },
    {
      siteId: 'kar-001',
      finds: [
        {
          fid: 'kar-001-cm-d001',
          title: 'Anthropomorphic flat figurine made from the leg bone of a large mammal, by Gumelnița Culture, BMM',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Anthropomorphic flat figurine made from the leg bone of a large mammal, by Gumelnița Culture, BMM.jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Anthropomorphic_flat_figurine_made_from_the_leg_bone_of_a_large_mammal%2C_by_Gumelni%C8%9Ba_Culture%2C_BMM.jpg'
        },
        {
          fid: 'kar-001-cm-d002',
          title: 'Flat anthropomorphic bone figurines, by Gumelnița Culture, Vidra (BMM), Sultana - Malu Roșu, Sărulești - Măgureni Movilă',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Flat anthropomorphic bone figurines, by Gumelnița Culture, Vidra (BMM), Sultana - Malu Roșu, Sărulești - Măgureni Movilă (MGCO).jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Flat_anthropomorphic_bone_figurines%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_(BMM)%2C_Sultana_-_Malu_Ro%C8%99u%2C_S%C4%83rule%C8%99ti_-_M%C4%83gureni_Movil%C4%83_(MGCO).jpg'
        },
        {
          fid: 'kar-001-cm-d003',
          title: '"En violon" - type bone figurine, by Gumelnița Culture, Vidra (BMM)',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: '"En violon" - type bone figurine, by Gumelnița Culture, Vidra (BMM).jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:%22En_violon%22_-_type_bone_figurine%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_(BMM).jpg'
        },
        {
          fid: 'kar-001-cm-d004',
          title: 'Anthropomorphic female clay figurine, by Gumelnița Culture, Vidra (BMM)',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Anthropomorphic female clay figurine, by Gumelnița Culture, Vidra (BMM).jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Anthropomorphic_female_clay_figurine%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_(BMM).jpg'
        },
        {
          fid: 'kar-001-cm-d005',
          title: 'Ceramic designs from Pietrele - Magura, Romania 2',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramic designs from Pietrele - Magura, Romania 2.png',
          credit: 'Drawings by I. Berdzenishvili, H. Nørgaard, E. Gavrila, T. Vachta, C. Georgescu; W. Rust Paper by: Norbert Benecke, Svend Hansen, Dirk Nowacki, Agathe Reingruber,Kenneth Ritchie and Jürgen Wunderlich',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_designs_from_Pietrele_-_Magura%2C_Romania_2.png'
        },
        {
          fid: 'kar-001-cm-d006',
          title: 'Ceramic designs from Pietrele - Magura, Romania',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramic designs from Pietrele - Magura, Romania.png',
          credit: 'Drawings by I. Berdzenishvili, H. Nørgaard, E. Gavrila, T. Vachta, C. Georgescu; W. Rust Paper by: Norbert Benecke, Svend Hansen, Dirk Nowacki, Agathe Reingruber,Kenneth Ritchie and Jürgen Wunderlich',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_designs_from_Pietrele_-_Magura%2C_Romania.png'
        },
        {
          fid: 'kar-001-cm-d007',
          title: 'Ceramic designs from Pietrele - Magura, Romania 1',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramic designs from Pietrele - Magura, Romania 1.png',
          credit: 'Drawings by I. Berdzenishvili, H. Nørgaard, E. Gavrila, T. Vachta, C. Georgescu; W. Rust Paper by: Norbert Benecke, Svend Hansen, Dirk Nowacki, Agathe Reingruber,Kenneth Ritchie and Jürgen Wunderlich',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_designs_from_Pietrele_-_Magura%2C_Romania_1.png'
        },
        {
          fid: 'kar-001-cm-d008',
          title: 'Ceramic House Model - National History Museum of Romania 12156',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramic House Model - National History Museum of Romania 12156.jpg',
          credit: 'CryolophosaurusEllioti',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_House_Model_-_National_History_Museum_of_Romania_12156.jpg'
        },
        {
          fid: 'kar-001-cm-d009',
          title: 'Ceramic house model - The Museum of Gumelnița Culture 10625',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Ceramic house model - The Museum of Gumelnița Culture 10625.jpg',
          credit: 'CryolophosaurusEllioti',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_house_model_-_The_Museum_of_Gumelni%C8%9Ba_Culture_10625.jpg'
        },
        {
          fid: 'kar-001-cm-d010',
          title: 'Pandativ de aur din neolitic (idol) (Gumelnita)',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Pandativ de aur din neolitic (idol) (Gumelnita).jpg',
          credit: 'Unknown author Unknown author',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Pandativ_de_aur_din_neolitic_(idol)_(Gumelnita).jpg'
        },
        {
          fid: 'kar-001-cm-d011',
          title: 'Kodžadermen-Gumelnița-Karanovo VI ceramic vessel',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Kodžadermen-Gumelnița-Karanovo VI ceramic vessel.png',
          credit: 'Tomasz J. Chmielewski, Judit P. Barna, Jovan Koledin, Adela Kovacs, Dragan Milanović Drawing after Todorova et al. 2002',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Kod%C5%BEadermen-Gumelni%C8%9Ba-Karanovo_VI_ceramic_vessel.png'
        },
        {
          fid: 'kar-001-cm-d012',
          title: 'Gumelnitaidol',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Gumelnitaidol.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Gumelnitaidol.JPG'
        },
        {
          fid: 'kar-001-cm-d013',
          title: 'GumelitaHeadIdol',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'GumelitaHeadIdol.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:GumelitaHeadIdol.JPG'
        },
        {
          fid: 'kar-001-cm-d014',
          title: 'GumelitaPotteryCover',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'GumelitaPotteryCover.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:GumelitaPotteryCover.JPG'
        },
        {
          fid: 'kar-001-cm-d015',
          title: 'GumelnitaAntropomorficfigures',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'GumelnitaAntropomorficfigures.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:GumelnitaAntropomorficfigures.JPG'
        },
        {
          fid: 'kar-001-cm-d016',
          title: 'GumelnitaPottery Sita',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'GumelnitaPottery Sita.JPG',
          credit: 'CristianChirita',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:GumelnitaPottery_Sita.JPG'
        },
        {
          fid: 'kar-001-cm-d017',
          title: 'NHM - Pazardzik Sitzidol',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'NHM - Pazardzik Sitzidol.jpg',
          credit: 'Wolfgang Sauber',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:NHM_-_Pazardzik_Sitzidol.jpg'
        },
        {
          fid: 'kar-001-cm-d018',
          title: 'Gumelnita - Figurine din teracotă Sultana',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Gumelnita - Figurine din teracotă Sultana.jpg',
          credit: 'Unknown author Unknown author',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Gumelnita_-_Figurine_din_teracot%C4%83_Sultana.jpg'
        },
        {
          fid: 'kar-001-cm-d020',
          title: 'Anthropomorphic clay figurines, by Gumelnița Culture, Vidra (BMM)',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Anthropomorphic clay figurines, by Gumelnița Culture, Vidra (BMM).jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Anthropomorphic_clay_figurines%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_(BMM).jpg'
        },
        {
          fid: 'kar-001-cm-d021',
          title: 'Clay vessel fragment with anthropomorphic representation, by Gumelnița Culture, Sultana - Malu Roșu (MGCO)',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Clay vessel fragment with anthropomorphic representation, by Gumelnița Culture, Sultana - Malu Roșu (MGCO).jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Clay_vessel_fragment_with_anthropomorphic_representation%2C_by_Gumelni%C8%9Ba_Culture%2C_Sultana_-_Malu_Ro%C8%99u_(MGCO).jpg'
        },
        {
          fid: 'kar-001-cm-d022',
          title: 'Vessel, pottery, 4500-4000 BC, AM Varna, Varm12',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Vessel, pottery, 4500-4000 BC, AM Varna, Varm12.jpg',
          credit: 'Zde',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Vessel%2C_pottery%2C_4500-4000_BC%2C_AM_Varna%2C_Varm12.jpg'
        },
        {
          fid: 'kar-001-cm-d023',
          title: 'DURANKULAK-idol-1',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'DURANKULAK-idol-1.tif',
          credit: '1926Bubi57',
          license: 'CC0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:DURANKULAK-idol-1.tif'
        },
        {
          fid: 'kar-001-cm-d024',
          title: 'NeolithicVessel B&W 1',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'NeolithicVessel B&W 1.jpg',
          credit: 'Rossitza Ohridska-Olson',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:NeolithicVessel_B%26W_1.jpg'
        },
        {
          fid: 'kar-001-cm-d025',
          title: 'Nova-Zagora-history-museum-vessel-5200yBC',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Nova-Zagora-history-museum-vessel-5200yBC.jpg',
          credit: 'Vassia Atanassova - Spiritia',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Nova-Zagora-history-museum-vessel-5200yBC.jpg'
        },
        {
          fid: 'kar-001-cm-d026',
          title: 'Clay figure in the Regional archaeological museum, Plovdiv 01',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: 'Clay figure in the Regional archaeological museum, Plovdiv 01.jpg',
          credit: 'Kritzolina',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Clay_figure_in_the_Regional_archaeological_museum%2C_Plovdiv_01.jpg'
        },
        {
          fid: 'kar-001-cm-d027',
          title: 'Tulip-shaped ceramic vase, Karanovo culture, Bulgaria, 6th millennium BC',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Tulip-shaped ceramic vase, Karanovo culture, Bulgaria, 6th millennium BC.jpg',
          credit: 'Mpb eu',
          license: 'CC BY-SA 3.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Tulip-shaped_ceramic_vase%2C_Karanovo_culture%2C_Bulgaria%2C_6th_millennium_BC.jpg'
        }
      ]
    },
    {
      siteId: 'cuc-001',
      finds: [
        {
          fid: 'cuc-001-cm-d001',
          title: 'Cucuteni culture ceramic \'stand\'',
          type: 'keramika',
          material: '',
          dating: '',
          museum: '',
          commons: 'Cucuteni culture ceramic \'stand\'.png',
          credit: 'Tomasz J. Chmielewski, Judit P. Barna, Jovan Koledin, Adela Kovacs, Dragan Milanović Photo after Preoteasa 2023',
          license: 'CC BY 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_culture_ceramic_\'stand\'.png'
        }
      ]
    },
    {
      siteId: 'kar-001',
      finds: [
        {
          fid: 'kar-001-cm-d001',
          title: '"En violon" - type bone figurine, by Gumelnița Culture, Vidra (BMM)',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: '',
          commons: '"En violon" - type bone figurine, by Gumelnița Culture, Vidra (BMM).jpg',
          credit: 'Neoclassicism Enthusiast',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://commons.wikimedia.org/wiki/File:%22En_violon%22_-_type_bone_figurine%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_(BMM).jpg'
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
