/* Europeana open-reuse (CC0 / CC BY / CC BY-SA) — remote thumbs, no local hosting.
 * Artefacts only (medals/stamps/landscapes pruned).
 */
(function () {
  'use strict';
  var DB = window.VINCA = window.VINCA || { sites: [], images: {} };
  var ADD = [
    {
      siteId: 'cuc-001',
      finds: [
        {
          fid: 'cuc-001-eu-001',
          title: 'Fragment ceramic de tip Cucuteni C cu reprezentare zoomorfă în relief',
          type: 'zoomorfna',
          material: '',
          dating: '',
          museum: 'Moldova National Museum Complex',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini29/e09d8536532c4d19ab2fe59edacb93e8.jpg',
          europeanaId: '/2048047/Clasate_39a90c9f3ec040a8ae03e65b12f66108',
          credit: 'Moldova National Museum Complex / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_39a90c9f3ec040a8ae03e65b12f66108'
        },
        {
          fid: 'cuc-001-eu-005',
          title: 'statuetă antropomorfă fragmentară, decorată cu incizii adânci, specifice fazei Cucuteni A; reprezintă o parte a piciorului stâng; pastă semi',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'National Museum of Bukovina',
          img: 'https://resource.culturalia.ro/public/2000/01/01/_SV-MB-validat_2020_03%20martie%202020_Bogdan%20Niculica_docpatv494/Imagini/40EE108A8FD24A90AE344935D48C68F5.TIF',
          europeanaId: '/951/Culturalia_96267aa7_18ef_4a16_974b_ba0f964a5d58',
          credit: 'National Museum of Bukovina / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/951/Culturalia_96267aa7_18ef_4a16_974b_ba0f964a5d58'
        },
        {
          fid: 'cuc-001-eu-006',
          title: 'Fragment ceramic provenit de la un vas de dimensiuni mari, de tip „Cucuteni C”, care păstrează o reprezentare zoomorfă în relief. După forma',
          type: 'zoomorfna',
          material: '',
          dating: '',
          museum: 'Moldova National Museum Complex',
          img: 'https://resource.culturalia.ro/public/2000/01/01/_IS-CNM-validat-spre-import_2021_01%20Ianuarie%202021_MONALISA_09%20septembrie%20Catalogator%20Daniela%20Musteret_docpatv495/Imagini/CCE75100A4EF49979CC03F18A8C9EB77.tif',
          europeanaId: '/951/Culturalia_97c54910_2425_4052_901d_4dbd9d961337',
          credit: 'Moldova National Museum Complex / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/951/Culturalia_97c54910_2425_4052_901d_4dbd9d961337'
        }
      ]
    },
    {
      siteId: 'ham-001',
      finds: [
        {
          fid: 'ham-001-eu-001',
          title: 'Gânditorul',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Gavrilă Simion Eco-Museum Research Institute Tulcea',
          img: 'https://resource.culturalia.ro/public/2000/01/01/_TL-ICEM_2020_07_iulie_Tocanie_Catalogare_Gabriela%20Radu_iulie%202020_Docpat%20Sculptura_iulie%202020_docpatv495/Imagini/8279E9582CE84D6CA4CEE4AF4A8C311B.tif',
          europeanaId: '/951/Culturalia_a6d7a361_fd71_440e_b85d_27553dc90ae1',
          credit: 'Gavrilă Simion Eco-Museum Research Institute Tulcea / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/951/Culturalia_a6d7a361_fd71_440e_b85d_27553dc90ae1'
        }
      ]
    },
    {
      siteId: 'ham-002',
      finds: [
        {
          fid: 'ham-002-eu-001',
          title: 'Gânditorul de la Hamangia',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'National Museum of Romanian History',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini45/03fcfa99693841be840650bb004e6f8d.jpg',
          europeanaId: '/2048047/Clasate_81e2513246e849a3955d71928342ae58',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_81e2513246e849a3955d71928342ae58'
        }
      ]
    },
    {
      siteId: 'kar-001',
      finds: [
        {
          fid: 'kar-001-eu-001',
          title: 'Idol stilizat din aur de formă rotundă',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Gumelnița Culture Museum',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini20/79a0abd076474076b5fe15f488fd4663.jpg',
          europeanaId: '/2048047/Clasate_fca8cf28e7774bf2869304f44fbcf649',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_fca8cf28e7774bf2869304f44fbcf649'
        },
        {
          fid: 'kar-001-eu-002',
          title: 'pintaderă',
          type: 'prosopomorfna',
          material: '',
          dating: '',
          museum: 'Gumelnița Culture Museum',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini41/2efcc347aeab4dd5869c11c1ec9c3952.jpg',
          europeanaId: '/2048047/Clasate_b00c82f6dcc1437cbb83a221d1f927e8',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_b00c82f6dcc1437cbb83a221d1f927e8'
        },
        {
          fid: 'kar-001-eu-003',
          title: 'Idol stilizat din aur de formă rotundă',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Gumelnița Culture Museum',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini32/a5fdb493cb534d0fb25c6a8db80f1d94.jpg',
          europeanaId: '/2048047/Clasate_1d5d1d3a4af543938a972319f2fc1102',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_1d5d1d3a4af543938a972319f2fc1102'
        },
        {
          fid: 'kar-001-eu-004',
          title: 'Idol stilizat din aur de formă rotundă',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Gumelnița Culture Museum',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini32/cf65b0b8395f4dbfb0d35c49ff9d8f4a.jpg',
          europeanaId: '/2048047/Clasate_21ad68d04fa84c8c98e2ae13aa43dcb1',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_21ad68d04fa84c8c98e2ae13aa43dcb1'
        },
        {
          fid: 'kar-001-eu-005',
          title: 'vas bitronconic',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Gumelnița Culture Museum',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini33/0f89949f482d4586abd958571171d590.jpg',
          europeanaId: '/2048047/Clasate_23e47bfd88ab44a9b216a3d4a037e9ff',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_23e47bfd88ab44a9b216a3d4a037e9ff'
        },
        {
          fid: 'kar-001-eu-006',
          title: 'Disc ornamental cu două perforații',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Gumelnița Culture Museum',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini47/6f5d664400b64ccbaea1172afe822181.jpg',
          europeanaId: '/2048047/Clasate_7edc927472584b44898bed1687dffd79',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_7edc927472584b44898bed1687dffd79'
        }
      ]
    },
    {
      siteId: 'kar-012',
      finds: [
        {
          fid: 'kar-012-eu-001',
          title: 'Idol din Cultura neolitică Gumelnița',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'Colecție particulară - București',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini16/3e3b160a8724477eabf7d3293c768416.jpg',
          europeanaId: '/2048047/Clasate_da06f78f9c004947bb60929c43a55dfa',
          credit: 'Colecție particulară - București / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_da06f78f9c004947bb60929c43a55dfa'
        }
      ]
    },
    {
      siteId: 'sta-001',
      finds: [
        {
          fid: 'sta-001-eu-001',
          title: 'castron cu picior, specific fazei târzii Starcevo-Criș, realizat dintr-o pastă cenușie, semifină, bine arsă, cu unele urme de ardere secunda',
          type: 'antropomorfna',
          material: '',
          dating: '',
          museum: 'National Museum of Bukovina',
          img: 'https://resource.culturalia.ro/public/2000/01/01/_SV-MB-validat_2020_07%20iulie%202020_Bogdan%20Niculica_docpatv494/Imagini/020C010F856448FE8DBD863636D015BD.TIF',
          europeanaId: '/951/Culturalia_2aa07719_ef2c_4142_acf7_1e810e2798e4',
          credit: 'National Museum of Bukovina / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/951/Culturalia_2aa07719_ef2c_4142_acf7_1e810e2798e4'
        }
      ]
    },
    {
      siteId: 'cuc-001',
      finds: [
        {
          fid: 'cuc-001-eu-101',
          title: 'Kruškolika slikana posuda, Cucuteni—Cetățuia',
          type: 'posuda',
          material: 'pečena glina, slikana',
          dating: 'eneolit (Cucuteni)',
          museum: 'Moldova National Museum Complex',
          inv: '21451',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini25/051e07db20dd48d6b62ba7ffce75414f.jpg',
          europeanaId: '/2048047/Clasate_5f9e7c94a9dc465492d851e36fdf9bbc',
          credit: 'Moldova National Museum Complex / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_5f9e7c94a9dc465492d851e36fdf9bbc'
        }
      ]
    },
    {
      siteId: 'cuc-003',
      finds: [
        {
          fid: 'cuc-003-eu-101',
          title: 'Ženska antropomorfna statueta, Scânteia',
          type: 'antropomorfna',
          material: 'pečena glina, urezana',
          dating: 'eneolit (Cucuteni)',
          museum: 'Moldova National Museum Complex',
          inv: '17032',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini31/c4ae3afa8bbb4d08a89d1bd98e2a7a71.jpg',
          europeanaId: '/2048047/Clasate_3213c12ab28c4a5c9ac8ac872e6c0234',
          credit: 'Moldova National Museum Complex / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_3213c12ab28c4a5c9ac8ac872e6c0234'
        }
      ]
    },
    {
      siteId: 'ham-001',
      finds: [
        {
          fid: 'ham-001-eu-101',
          title: 'Ženska antropomorfna figurina, Cernavodă',
          type: 'antropomorfna',
          material: 'glina, ručno oblikovana, pečena',
          dating: '4900–4700. p. n. e.',
          museum: 'National Museum of Romanian History',
          inv: '11655MNIR',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini28/09deb79779af4e78b2f14a204bdd8bf8.jpg',
          europeanaId: '/2048047/Clasate_47923e66a0514b79b487f1dc3f7af4da',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_47923e66a0514b79b487f1dc3f7af4da'
        }
      ]
    },
    {
      siteId: 'ham-002',
      finds: [
        {
          fid: 'ham-002-eu-101',
          title: 'Antropomorfna statueta, Baia',
          type: 'antropomorfna',
          material: 'glina, ručno oblikovana, pečena, urezana',
          dating: 'druga polovina VI – početak V milenijuma p. n. e.',
          museum: 'National Museum of Romanian History',
          inv: '11656',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini45/99ac27ec9d2448e0b8687a70535997c0.jpg',
          europeanaId: '/2048047/Clasate_836d6a4bcb694a0497fa38164ba70eb2',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_836d6a4bcb694a0497fa38164ba70eb2'
        },
        {
          fid: 'ham-002-eu-102',
          title: 'Antropomorfna posuda, Baia',
          type: 'posuda',
          material: 'glina, pečena, utiskivani ukras',
          dating: '4900–4700. p. n. e.',
          museum: 'National Museum of Romanian History',
          inv: '13796 MNIR',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini38/05e75038057f4730b13fba5c4b632556.jpg',
          europeanaId: '/2048047/Clasate_cb263bd927554137a9e0865d8d2cee4c',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_cb263bd927554137a9e0865d8d2cee4c'
        }
      ]
    },
    {
      siteId: 'kar-012',
      finds: [
        {
          fid: 'kar-012-eu-101',
          title: 'Zoomorfni poklopac, Gumelnița',
          type: 'zoomorfna',
          material: 'keramika',
          dating: 'eneolit (Gumelnița)',
          museum: 'National Museum of Romanian History',
          inv: '53217',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini46/e10b66c2019d4e4db3ed72fe5f17faee1200.jpg',
          europeanaId: '/2048047/Clasate_e66f7429ccc74a3daf93d6046f6f6c07',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_e66f7429ccc74a3daf93d6046f6f6c07'
        },
        {
          fid: 'kar-012-eu-102',
          title: 'Par antropomorfnih figurina, Gumelnița',
          type: 'antropomorfna',
          material: 'glina, ručno oblikovana, pečena',
          dating: '4600–4000. p. n. e.',
          museum: 'National Museum of Romanian History',
          inv: '102313',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini15/0f90f9a6dbdc48b7ae4e2686d4c1e71a.jpg',
          europeanaId: '/2048047/Clasate_360a0c113a404cb8968b9c2ba5ed5aab',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_360a0c113a404cb8968b9c2ba5ed5aab'
        },
        {
          fid: 'kar-012-eu-103',
          title: 'Zlatni privezak, Gumelnița',
          type: 'nakit',
          material: 'zlato',
          dating: 'druga polovina V milenijuma p. n. e.',
          museum: 'National Museum of Romanian History',
          inv: '9001',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini6/3fed6bddd3304fb393e3deacbd59b125.jpg',
          europeanaId: '/2048047/Clasate_a922a55d971f462e93c99426e14545ff',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_a922a55d971f462e93c99426e14545ff'
        }
      ]
    },
    {
      siteId: 'kar-013',
      finds: [
        {
          fid: 'kar-013-eu-101',
          title: 'Antropomorfna posuda, Vidra',
          type: 'posuda',
          material: 'glina, ručno oblikovana, pečena',
          dating: 'eneolit (Gumelnița)',
          museum: 'Bucharest Municipality Museum',
          inv: '17519',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini50/99f29d6d63e843f693b69ae5321f9ee3.jpg',
          europeanaId: '/2048047/Clasate_41ac8c56e0734dffac754492c07a8a5d',
          credit: 'Bucharest Municipality Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_41ac8c56e0734dffac754492c07a8a5d'
        }
      ]
    },
    {
      siteId: 'kar-014',
      finds: [
        {
          fid: 'kar-014-eu-101',
          title: 'Antropomorfna figurina, Sultana—Malu Roșu',
          type: 'antropomorfna',
          material: 'pečena glina',
          dating: 'druga polovina V milenijuma p. n. e.',
          museum: 'Gumelnița Culture Museum',
          inv: '5697',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini33/c89ef2bac7704f1cacc1d6e82ec78a55.jpg',
          europeanaId: '/2048047/Clasate_0d4d0839b37f4667ba629fceb4c0f2ef',
          credit: 'Gumelnița Culture Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_0d4d0839b37f4667ba629fceb4c0f2ef'
        },
        {
          fid: 'kar-014-eu-102',
          title: 'Bikonična antropomorfna posuda, Sultana',
          type: 'posuda',
          material: 'glina, ručno oblikovana, pečena',
          dating: 'eneolit (Gumelnița)',
          museum: 'Teohari Antonescu Giurgiu County Museum',
          inv: '2668',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini30/3d0766faa7154eb4a9647fbdd6e86e67.jpg',
          europeanaId: '/2048047/Clasate_3f71fb1183f54adb81e886da0fef9675',
          credit: 'Teohari Antonescu Giurgiu County Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_3f71fb1183f54adb81e886da0fef9675'
        }
      ]
    },
    {
      siteId: 'kar-015',
      finds: [
        {
          fid: 'kar-015-eu-101',
          title: 'Askos, Căscioarele',
          type: 'posuda',
          material: 'keramika',
          dating: '4700–4000. p. n. e. (izvor: „sec. 47–40 a. Chr.“)',
          museum: 'National Museum of Romanian History',
          inv: '13750',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini54/9e40c80dae1143958ce9c2b5b3a10c591200.jpg',
          europeanaId: '/2048047/Clasate_ee3a390bda93473ea1a481ae968948c4',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_ee3a390bda93473ea1a481ae968948c4'
        }
      ]
    },
    {
      siteId: 'sta-107',
      finds: [
        {
          fid: 'sta-107-eu-101',
          title: 'Antropomorfni idol, Tășnad—Sere',
          type: 'antropomorfna',
          material: 'glina',
          dating: 'druga polovina VI milenijuma p. n. e., rani neolit',
          museum: 'Satu Mare County Museum',
          inv: '49366',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini41/35407ffc3e4543b1ba50321fe1e020ff.jpg',
          europeanaId: '/2048047/Clasate_b320d0d8d0f1460f91f7e309da428513',
          credit: 'Satu Mare County Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_b320d0d8d0f1460f91f7e309da428513'
        },
        {
          fid: 'sta-107-eu-102',
          title: 'Pintadera, Tășnad',
          type: 'pintadera',
          material: 'glina',
          dating: 'druga polovina VI milenijuma p. n. e., rani neolit',
          museum: 'Satu Mare County Museum',
          inv: '40944',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini38/319c311f106641a2afbff85fc4a4e158.jpg',
          europeanaId: '/2048047/Clasate_cd94c4589e704dddaecc16e0c7d9af29',
          credit: 'Satu Mare County Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_cd94c4589e704dddaecc16e0c7d9af29'
        }
      ]
    },
    {
      siteId: 'sta-011',
      finds: [
        {
          fid: 'sta-011-eu-101',
          title: 'Saćasta pintadera, Gura Baciului',
          type: 'pintadera',
          material: 'glina, ručno oblikovana, pečena',
          dating: 'neolit (Starčevo–Kriš)',
          museum: 'National Museum of Transylvanian History',
          inv: 'P. 55553',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini32/17359ac0a7b34d8fb86ef5adddb5db5c.jpg',
          europeanaId: '/2048047/Clasate_1e87933e38f7442490cf9befe1ee5771',
          credit: 'National Museum of Transylvanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_1e87933e38f7442490cf9befe1ee5771'
        }
      ]
    },
    {
      siteId: 'sta-012',
      finds: [
        {
          fid: 'sta-012-eu-101',
          title: 'Žrtvenik sa recipijentom, Cârcea—Hanuri',
          type: 'zrtvenik',
          material: 'glina, ručno oblikovana, pečena, glačana',
          dating: '5800–5700. p. n. e.',
          museum: 'Craiova Museum of Oltenia - History and Archeology Department',
          inv: 'I 47473',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini19/1b8bf2025b2a4534a8f4973cd16eb511.jpg',
          europeanaId: '/2048047/Clasate_f13a8125860b4133a60b848eb26de197',
          credit: 'Craiova Museum of Oltenia - History and Archeology Department / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_f13a8125860b4133a60b848eb26de197'
        },
        {
          fid: 'sta-012-eu-102',
          title: 'Slikana loptasta posuda, Cârcea—Hanuri',
          type: 'posuda',
          material: 'glina, ručno oblikovana, pečena, slikana',
          dating: '5800–5700. p. n. e.',
          museum: 'The Museum of Oltenia',
          inv: 'I 8299',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini34/78b4588be20c4cf6bea16a3ad3f420da.jpg',
          europeanaId: '/2048047/Clasate_17b13720aa664d648cd4b49eb9eaff53',
          credit: 'The Museum of Oltenia / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_17b13720aa664d648cd4b49eb9eaff53'
        }
      ]
    },
    {
      siteId: 'sta-013',
      finds: [
        {
          fid: 'sta-013-eu-101',
          title: 'Minijaturni žrtvenik, Trestiana',
          type: 'zrtvenik',
          material: 'glina, ručno oblikovana, pečena',
          dating: 'rani neolit (Starčevo–Kriš)',
          museum: 'Vasile Pârvan Bârlad Museum',
          inv: 'A/8743',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini40/1e7efe16d3d7417689f525142975eab4.jpg',
          europeanaId: '/2048047/Clasate_c1120c1ff5524d139850e4bf04f108ea',
          credit: 'Vasile Pârvan Bârlad Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_c1120c1ff5524d139850e4bf04f108ea'
        },
        {
          fid: 'sta-013-eu-102',
          title: 'Antropomorfna statueta, Trestiana',
          type: 'antropomorfna',
          material: 'glina',
          dating: 'rani neolit (Starčevo–Kriš)',
          museum: 'Vasile Pârvan Bârlad Museum',
          inv: 'A/8747',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini35/cc3fc93fcbcf48b2bb30ac68d7c8e717.jpg',
          europeanaId: '/2048047/Clasate_f3d0b57747e2424b9b25672708a8a1a2',
          credit: 'Vasile Pârvan Bârlad Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_f3d0b57747e2424b9b25672708a8a1a2'
        },
        {
          fid: 'sta-013-eu-103',
          title: 'Konusni idol, Trestiana',
          type: 'antropomorfna',
          material: 'glina, ručno oblikovana',
          dating: 'rani neolit (Starčevo–Kriš)',
          museum: 'Vasile Pârvan Bârlad Museum',
          inv: 'A/8804',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini33/8bb252fe1e384048a8462214f13a60c9.jpg',
          europeanaId: '/2048047/Clasate_259167ce7ddb4208b0c8d757d879ff01',
          credit: 'Vasile Pârvan Bârlad Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_259167ce7ddb4208b0c8d757d879ff01'
        },
        {
          fid: 'sta-013-eu-104',
          title: 'Zoomorfni idol, Trestiana',
          type: 'zoomorfna',
          material: 'fina glina, ručno oblikovana, glačana',
          dating: 'rani neolit (Starčevo–Kriš)',
          museum: 'Vasile Pârvan Bârlad Museum',
          inv: 'A/8797',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini41/6b5542e46503490bb1bfc7316bc39fc4.jpg',
          europeanaId: '/2048047/Clasate_afb7d1184267490492b4ccc1e6eb339e',
          credit: 'Vasile Pârvan Bârlad Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_afb7d1184267490492b4ccc1e6eb339e'
        },
        {
          fid: 'sta-013-eu-105',
          title: 'Pintadera, Trestiana',
          type: 'pintadera',
          material: 'glina, ručno oblikovana, pečena',
          dating: 'rani neolit (Starčevo–Kriš)',
          museum: 'Vasile Pârvan Bârlad Museum',
          inv: 'A5574',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini38/5235f056e2cd49f7a73879d37cedb928.jpg',
          europeanaId: '/2048047/Clasate_c9ce94f5529043fe9bf44f450fe0c700',
          credit: 'Vasile Pârvan Bârlad Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_c9ce94f5529043fe9bf44f450fe0c700'
        }
      ]
    },
    {
      siteId: 'vin-101',
      finds: [
        {
          fid: 'vin-101-eu-101',
          title: 'Bikonična posuda, Turdaș',
          type: 'posuda',
          material: 'keramika',
          dating: 'neolit (Vinča–Turdaș)',
          museum: 'National Museum of Romanian History',
          inv: '54063',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini60/4f911725e5af4a74bdbd6a4fd4dd48701200.jpg',
          europeanaId: '/2048047/Clasate_39df80294e76439a8e8a63c15dc785dd',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_39df80294e76439a8e8a63c15dc785dd'
        }
      ]
    },
    {
      siteId: 'vin-103',
      finds: [
        {
          fid: 'vin-103-eu-101',
          title: 'Prosopomorfni poklopac, Parța',
          type: 'prosopomorfna',
          material: 'glina, pečena',
          dating: 'srednji neolit (kultura Banata / Vinča)',
          museum: 'National Museum of Banat',
          inv: '6663',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini36/61fa60430595496fb65df055e3eaed75.jpg',
          europeanaId: '/2048047/Clasate_ce880b3906014b18ab51bb194501a823',
          credit: 'National Museum of Banat / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_ce880b3906014b18ab51bb194501a823'
        },
        {
          fid: 'vin-103-eu-102',
          title: 'Antropomorfna posuda, Parța—Tell I',
          type: 'posuda',
          material: 'glina, pečena',
          dating: 'kasni neolit',
          museum: 'National Museum of Banat',
          inv: '26427',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini31/7c88f03f9bcb4bd8bd6f6ed3515de090.jpg',
          europeanaId: '/2048047/Clasate_2c371f55ff4b47f6a3c6d47a728b0876',
          credit: 'National Museum of Banat / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_2c371f55ff4b47f6a3c6d47a728b0876'
        }
      ]
    },
    {
      siteId: 'vin-104',
      finds: [
        {
          fid: 'vin-104-eu-101',
          title: 'Antropomorfna statueta, Uivar',
          type: 'antropomorfna',
          material: 'pečena glina',
          dating: 'V milenijum p. n. e., kasni neolit',
          museum: 'National Museum of Banat',
          inv: '27797',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini20/de8bc4c76ff746f7985e027a36c870ab.jpg',
          europeanaId: '/2048047/Clasate_f7f6ed7d06e2454d9de97b7edab64315',
          credit: 'National Museum of Banat / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_f7f6ed7d06e2454d9de97b7edab64315'
        },
        {
          fid: 'vin-104-eu-102',
          title: 'Glava statuete sa maskom, Uivar',
          type: 'antropomorfna',
          material: 'pečena glina',
          dating: 'V milenijum p. n. e., kasni neolit',
          museum: 'National Museum of Banat',
          inv: '27805',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini48/3e7c43cd29af4437b04522b4be8e5cd5.jpg',
          europeanaId: '/2048047/Clasate_04db18287f34469fb9e2961d9d6f2fe2',
          credit: 'National Museum of Banat / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_04db18287f34469fb9e2961d9d6f2fe2'
        }
      ]
    },
    {
      siteId: 'vin-105',
      finds: [
        {
          fid: 'vin-105-eu-101',
          title: 'Antropomorfni reljef na ulomku posude, Zorlențu Mare',
          type: 'antropomorfna',
          material: 'glina, pečena',
          dating: 'srednji neolit (Vinča)',
          museum: 'Mountainous Banat Museum',
          inv: '413',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini45/407173421a0f457383744e4f2abf1795.jpg',
          europeanaId: '/2048047/Clasate_87c4c1c34aad4abda7fcd2a87eaf44b7',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_87c4c1c34aad4abda7fcd2a87eaf44b7'
        },
        {
          fid: 'vin-105-eu-102',
          title: 'Prosopomorfni poklopac, Zorlențu Mare',
          type: 'prosopomorfna',
          material: 'glina, pečena, urezana, inkrustovana',
          dating: 'srednji neolit (Vinča)',
          museum: 'Mountainous Banat Museum',
          inv: '416',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini44/071f268320d542f0afccaa579b2a63bb.jpg',
          europeanaId: '/2048047/Clasate_913cc025a64b4ffd8e266619ccaa2507',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_913cc025a64b4ffd8e266619ccaa2507'
        },
        {
          fid: 'vin-105-eu-103',
          title: 'Dvoglava antropomorfna statueta, Zorlențu Mare',
          type: 'antropomorfna',
          material: 'pečena glina',
          dating: 'V milenijum p. n. e., srednji neolit',
          museum: 'Mountainous Banat Museum',
          inv: '414',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini36/1b17b0f058864a4e9604a791044ae928.jpg',
          europeanaId: '/2048047/Clasate_d4c79371dea14d6ea9371204026dcedd',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_d4c79371dea14d6ea9371204026dcedd'
        }
      ]
    },
    {
      siteId: 'vin-106',
      finds: [
        {
          fid: 'vin-106-eu-101',
          title: 'Prosopomorfni poklopac, Liubcova',
          type: 'prosopomorfna',
          material: 'pečena glina',
          dating: 'V milenijum p. n. e.',
          museum: 'Mountainous Banat Museum',
          inv: '417',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini33/f05fb1b440664246af8dfc7f072d6d34.jpg',
          europeanaId: '/2048047/Clasate_23336a4ad6bc47faa81f2977ffcc0afe',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_23336a4ad6bc47faa81f2977ffcc0afe'
        },
        {
          fid: 'vin-106-eu-102',
          title: 'Antropomorfna statueta, Liubcova',
          type: 'antropomorfna',
          material: 'pečena glina, urezana',
          dating: 'kasni neolit (Vinča)',
          museum: 'Mountainous Banat Museum',
          inv: '339',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini26/4305c2bff4124023b551005bbe007414.jpg',
          europeanaId: '/2048047/Clasate_4eb1c8babf4a4b60853b91aeefe80b67',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_4eb1c8babf4a4b60853b91aeefe80b67'
        },
        {
          fid: 'vin-106-eu-103',
          title: 'Zoomorfni amulet (onager), Liubcova',
          type: 'zoomorfna',
          material: 'kamen, glačan',
          dating: 'srednji neolit (Vinča)',
          museum: 'Mountainous Banat Museum',
          inv: '373',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini31/d70345015738494aa339a43d70618e1a.jpg',
          europeanaId: '/2048047/Clasate_32f778f65977499a8c93b6112169fc56',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_32f778f65977499a8c93b6112169fc56'
        }
      ]
    },
    {
      siteId: 'vin-107',
      finds: [
        {
          fid: 'vin-107-eu-101',
          title: 'Antropomorfna figurina, Rast',
          type: 'antropomorfna',
          material: 'glina',
          dating: 'neolit (Vinča)',
          museum: 'National Museum of Romanian History',
          inv: '15843',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini57/21f1d1bfd48e43e6b4daa19169658e9b1200.jpg',
          europeanaId: '/2048047/Clasate_e737d449b3244ca6bd7f2a6f2e2274c8',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_e737d449b3244ca6bd7f2a6f2e2274c8'
        },
        {
          fid: 'vin-107-eu-102',
          title: 'Antropomorfna statueta, Rast',
          type: 'antropomorfna',
          material: 'glina, ručno oblikovana, pečena',
          dating: 'druga polovina VI – prva polovina V milenijuma p. n. e.',
          museum: 'National Museum of Romanian History',
          inv: '12086',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini38/198abadec99549faa2d9b10b2704a7ff.jpg',
          europeanaId: '/2048047/Clasate_c9bcac6e4e734bb1b566dc552fcf3d34',
          credit: 'National Museum of Romanian History / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_c9bcac6e4e734bb1b566dc552fcf3d34'
        }
      ]
    },
    {
      siteId: 'vin-110',
      finds: [
        {
          fid: 'vin-110-eu-101',
          title: 'Minijaturni žrtvenik sa urezima, Gornea',
          type: 'zrtvenik',
          material: 'pečena glina, urezana',
          dating: 'srednji neolit (Vinča)',
          museum: 'Mountainous Banat Museum',
          inv: '421',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini33/4d3295b7bc8c4266aac5ea13b8992ad1.jpg',
          europeanaId: '/2048047/Clasate_254084ced27b4cbf8df4f18b02da2fc7',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_254084ced27b4cbf8df4f18b02da2fc7'
        },
        {
          fid: 'vin-110-eu-102',
          title: 'Zoomorfni amulet od alabastera, Gornea',
          type: 'zoomorfna',
          material: 'alabaster, glačan, probušen',
          dating: 'srednji neolit (Vinča)',
          museum: 'Mountainous Banat Museum',
          inv: '379',
          img: 'https://resource.culturalia.ro/imagini-clasate/imagini32/e88b1fd318494bd3947e67885c18b736.jpg',
          europeanaId: '/2048047/Clasate_1a79d90ed3134e8a9a7ed1aa430eb4a7',
          credit: 'Mountainous Banat Museum / Europeana',
          license: 'CC BY-SA 4.0',
          srcUrl: 'https://www.europeana.eu/item/2048047/Clasate_1a79d90ed3134e8a9a7ed1aa430eb4a7'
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
      if (f.europeanaId) have['eu:' + f.europeanaId] = 1;
      if (f.img) have['i:' + f.img] = 1;
    });
    block.finds.forEach(function (f) {
      if (have[f.fid] || (f.europeanaId && have['eu:' + f.europeanaId]) || (f.img && have['i:' + f.img])) return;
      s.finds.push(f);
    });
  });
})();
