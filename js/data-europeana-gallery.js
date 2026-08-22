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
