/* ==========================================================================
   Levi's kitchen — Part 3 Recipe Collection (18 Bilingual Recipes)
   - +2 Autumn Seasonal & +2 Winter Seasonal (completing 14 Seasonal)
   - +2 Bowls (completing 4 Bowls)
   - +4 Egg
   - +4 Pasta
   - +4 After Workout (1–4 of 6)
   ========================================================================== */

(function () {
  "use strict";
  var extra = [
    /* ======================================================================
       SEASONAL — +2 AUTUMN / FALL DISHES (making 4 Autumn total)
       ====================================================================== */
    {
      id: "autumn-roasted-pumpkin-ginger-carrot-soup",
      category: "seasonal",
      season: "autumn",
      image: "./images/autumn-pumpkin-ginger-soup.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 40,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Roasted Hokkaido Pumpkin, Carrot & Fresh Ginger Velouté",
        excerpt:
          "Oven-caramelized Hokkaido red kuri pumpkin and sweet autumn carrots blended with warming fresh ginger, turmeric, and toasted pumpkin seeds.",
        description: [
          "Roasting thin-skinned Hokkaido pumpkin wedges in the oven before blending deepens their chestnut-sweet flesh far beyond boiled soup, while keeping the skin intact preserves concentrated beta-carotene and fibre.",
          "Grated fresh ginger and a squeeze of orange juice brighten the velvety purée without needing cream or butter."
        ],
        highlights: ["Autumn Harvest", "100% Plant-Based", "Immune-Warming Ginger"],
        ingredients: [
          { name: "Hokkaido (red kuri) pumpkin, seeded & sliced (skin on)", qty: 450, unit: "g" },
          { name: "Carrots, scrubbed & halved", qty: 180, unit: "g" },
          { name: "Yellow onion, quartered", qty: 1, unit: "pc" },
          { name: "Fresh ginger root, grated", qty: 1, unit: "tbsp" },
          { name: "Low-sodium vegetable stock", qty: 520, unit: "ml" },
          { name: "Fresh orange juice", qty: 2, unit: "tbsp" },
          { name: "Toasted pumpkin seeds", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil & sea salt", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Slicing Pumpkin & Roots",
            minutes: 10,
            steps: [
              {
                heading: "Wedge Hokkaido pumpkin & carrots",
                minutes: 10,
                text: "Preheat oven to 205 °C. Scrub the Hokkaido pumpkin, scoop seeds, cut into wedges without peeling, and toss on a tray with carrots, onion, and olive oil."
              }
            ]
          },
          {
            title: "Oven Caramelization",
            minutes: 25,
            steps: [
              {
                heading: "Roast until golden & fork-tender",
                minutes: 25,
                text: "Roast at 205 °C for 25 minutes until edges caramelize and flesh is completely tender."
              }
            ]
          },
          {
            title: "Ginger Blending & Garnish",
            minutes: 5,
            steps: [
              {
                heading: "Blend with hot stock, ginger & orange",
                minutes: 5,
                text: "Transfer roasted vegetables to a blender with hot stock, freshly grated ginger, and orange juice. Purée velvety smooth and serve topped with toasted pumpkin seeds."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sült Hokkaido tök- és sárgarépakrémleves friss gyömbérrel",
        excerpt:
          "Sütőben karamellizált héjas Hokkaido tökből és édes őszi sárgarépából turmixolt bársonyos krémleves friss gyömbérrel és pirított tökmaggal.",
        description: [
          "A vékony héjú Hokkaido tököt hámozás nélkül, sütőben karamellizáljuk turmixolás előtt, így gesztenyésen telt ízt és kimagasló béta-karotin-tartalmat ad tejszín hozzáadása nélkül is.",
          "A frissen reszelt gyömbér és két evőkanál friss narancslé üde, melengető egyensúlyt teremt a hűvös októberi estéken."
        ],
        highlights: ["Őszi betakarítás", "100% növényi", "Melengető gyömbér"],
        ingredients: [
          { name: "Hokkaido tök, kimagozva és gerezdelve (héjastul)", qty: 450, unit: "g" },
          { name: "Sárgarépa, megmosva és felezve", qty: 180, unit: "g" },
          { name: "Vöröshagyma, negyedelve", qty: 1, unit: "db" },
          { name: "Friss gyömbér, finomra reszelve", qty: 1, unit: "ek" },
          { name: "Sószegény zöldségalaplé", qty: 520, unit: "ml" },
          { name: "Frissen facsart narancslé", qty: 2, unit: "ek" },
          { name: "Pirított tökmag", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj és tengeri só", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A tök és a répa előkészítése",
            minutes: 10,
            steps: [
              {
                heading: "Gerezdelés hámozás nélkül",
                minutes: 10,
                text: "Melegítsd elő a sütőt 205 °C-ra. Mosd meg a Hokkaido tököt, magozd ki, vágd gerezdekre, és forgasd össze tepsin a répával, hagymával és olívaolajjal."
              }
            ]
          },
          {
            title: "Sütőben karamellizálás",
            minutes: 25,
            steps: [
              {
                heading: "Puhára és aranybarnára sütés",
                minutes: 25,
                text: "Süsd 205 °C-on 25 percig, amíg a tök szélei enyhén megpirulnak és a húsa vajpuha lesz."
              }
            ]
          },
          {
            title: "Gyömbéres turmixolás",
            minutes: 5,
            steps: [
              {
                heading: "Selymesítés forró alaplével",
                minutes: 5,
                text: "Turmixold teljesen simára a sült zöldségeket a forró alaplével, a friss gyömbérrel és a narancslével, majd pirított tökmaggal tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "autumn-roasted-fig-walnut-goat-cheese-kale",
      category: "seasonal",
      season: "autumn",
      image: "./images/autumn-fig-walnut-kale.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 25,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Warm Massaged Kale, Roasted Fresh Fig, Walnut & Goat Cheese Salad",
        excerpt:
          "Tender olive-oil-massaged curly kale tossed with honey-roasted autumn figs, crunchy toasted walnuts, crisp apple slivers, and soft goat cheese.",
        description: [
          "Massaging raw curly kale leaves for two minutes with a drop of olive oil and lemon juice naturally breaks down tough cellulose fibres, turning the dark leafy greens silky, sweet, and effortless to digest.",
          "Topped with jammy warm September figs roasted alongside omega-3-rich walnuts and tangy goat cheese, it captures early autumn elegance in twenty-five minutes."
        ],
        highlights: ["Omega-3 Walnuts", "Vitamin K & Calcium", "Early Autumn Harvest"],
        ingredients: [
          { name: "Fresh curly or Cavolo Nero kale, stems stripped", qty: 140, unit: "g" },
          { name: "Ripe fresh autumn figs, halved", qty: 6, unit: "pcs" },
          { name: "Walnut halves", qty: 45, unit: "g" },
          { name: "Soft fresh goat cheese, crumbled", qty: 65, unit: "g" },
          { name: "Crisp tart apple, thinly sliced", qty: 0.5, unit: "pc" },
          { name: "Apple cider vinegar", qty: 1, unit: "tbsp" },
          { name: "Raw honey", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Prepping Kale & Halving Figs",
            minutes: 10,
            steps: [
              {
                heading: "Strip & massage kale leaves",
                minutes: 6,
                text: "Preheat oven to 195 °C. Tear kale leaves into bite-sized pieces and massage gently by hand for 2 minutes with olive oil, apple cider vinegar, and a pinch of salt until glossy and tender."
              },
              {
                heading: "Halve fresh figs & slice apple",
                minutes: 4,
                text: "Halve the ripe figs lengthwise and slice the crisp apple thinly."
              }
            ]
          },
          {
            title: "Roasting Figs & Toasting Walnuts",
            minutes: 12,
            steps: [
              {
                heading: "Roast figs with honey & walnuts",
                minutes: 12,
                text: "Place halved figs cut-side up on a small tray with a drizzle of honey, scatter walnuts alongside for the final 6 minutes, and roast at 195 °C for 12 minutes total until jammy."
              }
            ]
          },
          {
            title: "Warm Autumn Assembly",
            minutes: 3,
            steps: [
              {
                heading: "Layer figs, walnuts & goat cheese",
                minutes: 3,
                text: "Arrange the tender massaged kale and apple slices on plates, nestle warm roasted figs on top, and scatter toasted walnuts and soft goat cheese."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sült fügés, pirított diós és kecskesajtos fodroskel-saláta",
        excerpt:
          "Olívaolajjal puhára átmasszírozott fodroskel mézzel sült őszi fügével, pirított dióval, roppanós almaszeletekkel és lágy kecskesajttal.",
        description: [
          "Ha a nyers fodroskelleveleket két percig olívaolajjal és almaecettel gyengéden átmasszírozzuk, a rostjai selymessé és könnyen emészthetővé válnak.",
          "A sütőben lekvárosra sült szeptemberi füge, az omega-3-ban gazdag pirított dió és a krémes kecskesajt huszonöt perc alatt varázsol belőle elegáns őszi fogást."
        ],
        highlights: ["Omega-3 dióból", "K-vitamin és kalcium", "Kora őszi ízek"],
        ingredients: [
          { name: "Friss fodroskel vagy fekete kel, szár nélkül", qty: 140, unit: "g" },
          { name: "Érett friss füge, félbevágva", qty: 6, unit: "db" },
          { name: "Dióbél", qty: 45, unit: "g" },
          { name: "Lágy kecskesajt, morzsolva", qty: 65, unit: "g" },
          { name: "Roppanós savanykás alma, vékonyra szeletelve", qty: 0.5, unit: "db" },
          { name: "Almaecet", qty: 1, unit: "ek" },
          { name: "Termelői méz", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "A kel puhítása és a füge előkészítése",
            minutes: 10,
            steps: [
              {
                heading: "A fodroskel átmasszírozása",
                minutes: 6,
                text: "Melegítsd elő a sütőt 195 °C-ra. Tépkedd falatnyira a kelleveleket, és az olívaolajjal, almaecettel meg csipet sóval kézzel masszírozd 2 percig, amíg sötétzöld és puha lesz."
              },
              {
                heading: "Füge és alma szeletelése",
                minutes: 4,
                text: "Vágd félbe a fügéket, az almát pedig szeleteld vékonyra."
              }
            ]
          },
          {
            title: "A füge sütése és a dió pirítása",
            minutes: 12,
            steps: [
              {
                heading: "Sütés mézzel 12 perc alatt",
                minutes: 12,
                text: "Tedd a fügéket vágott felükkel felfelé tepsire pár csepp mézzel, az utolsó 6 percre szórd mellé a diót is, és süsd 195 °C-on összesen 12 percig."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Rétegezés kecskesajttal",
                minutes: 3,
                text: "Halmozd tányérra a puha fodroskelt és az almát, ültesd rá a meleg sült fügét, végül szórd meg a pirított dióval és a morzsolt kecskesajttal."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       SEASONAL — 2 WINTER DISHES (completing 14 Seasonal)
       ====================================================================== */
    {
      id: "winter-roasted-root-citrus-chickpea-traybake",
      category: "seasonal",
      season: "winter",
      image: "./images/winter-root-citrus-roast.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 45,
      prepMinutes: 12,
      defaultServings: 2,
      en: {
        title: "Winter Root Vegetable, Blood Orange & Rosemary Chickpea Roast",
        excerpt:
          "Honey-glazed beetroot, parsnip, carrot, and crispy rosemary chickpeas brightened with jewel-red winter blood orange segments and tahini.",
        description: [
          "Mid-winter cellar roots — earthy red beetroot, sweet parsnip, and carrots — reach vibrant harmony when cut through by the bright citrus acidity and anthocyanins of fresh winter blood oranges.",
          "Roasting chickpeas right on the tray alongside woody rosemary needles adds warming crunch and plant protein for a deeply satisfying cold-weather dinner."
        ],
        highlights: ["Winter Vitamin C", "100% Plant-Based", "High Fibre"],
        ingredients: [
          { name: "Raw beetroot, peeled & cut into narrow wedges", qty: 200, unit: "g" },
          { name: "Parsnips & carrots, cut into batons", qty: 280, unit: "g" },
          { name: "Cooked chickpeas, patted dry", qty: 200, unit: "g" },
          { name: "Winter blood orange (or navel orange), segmented", qty: 1, unit: "pc" },
          { name: "Fresh rosemary sprigs, needles stripped", qty: 2, unit: "sprigs" },
          { name: "Light tahini paste", qty: 1.5, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Sea salt & cracked black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Cutting Winter Cellar Roots",
            minutes: 12,
            steps: [
              {
                heading: "Peel & wedge beetroot, parsnip & carrot",
                minutes: 8,
                text: "Preheat oven to 205 °C. Cut beetroot into slim wedges so it cooks at the same pace as thicker carrot and parsnip batons."
              },
              {
                heading: "Toss with chickpeas & rosemary",
                minutes: 4,
                text: "Spread roots and dried chickpeas on a baking sheet and toss evenly with olive oil, rosemary needles, salt, and pepper."
              }
            ]
          },
          {
            title: "High-Heat Winter Tray Roast",
            minutes: 28,
            steps: [
              {
                heading: "Roast until roots caramelize & chickpeas pop",
                minutes: 28,
                text: "Roast at 205 °C for 28 minutes, turning halfway, until roots are tender-sweet and chickpeas turn crisp."
              }
            ]
          },
          {
            title: "Blood Orange & Tahini Finish",
            minutes: 5,
            steps: [
              {
                heading: "Segment orange & drizzle tahini",
                minutes: 5,
                text: "Cut the peel off the blood orange to release juicy segments, whisk squeezed juice from the membranes into tahini, and serve over the warm roast."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Téli rozmaringos sült gyökérzöldségek vérnaranccsal és csicseriborsóval",
        excerpt:
          "Sütőben karamellizált cékla, paszternák, sárgarépa és ropogós rozmaringos csicseriborsó friss téli vérnarancsgerezdekkel és tahinivel.",
        description: [
          "A téli kamra legértékesebb gyökérzöldségei — a cékla, a paszternák és a sárgarépa — egészen új életre kelnek, ha a lédús, C-vitaminban gazdag téli vérnarancs üde savasságával párosítjuk őket.",
          "A velük együtt ropogósra sült, rozmaringos csicseriborsó tartalmas növényi fehérjét ad ehhez a szívmelengető téli tálhoz."
        ],
        highlights: ["Téli C-vitamin", "100% növényi", "Magas rosttartalom"],
        ingredients: [
          { name: "Nyers cékla, meghámozva és vékony gerezdekre vágva", qty: 200, unit: "g" },
          { name: "Paszternák és sárgarépa, hasábokra vágva", qty: 280, unit: "g" },
          { name: "Főtt csicseriborsó, szárazra törölve", qty: 200, unit: "g" },
          { name: "Téli vérnarancs (vagy narancs), kifilézetlen gerezdekben", qty: 1, unit: "db" },
          { name: "Friss rozmaringlevelek", qty: 2, unit: "ág" },
          { name: "Világos tahini", qty: 1.5, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Tengeri só és fekete bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Téli gyökérzöldségek darabolása",
            minutes: 12,
            steps: [
              {
                heading: "Cékla, paszternák és répa felvágása",
                minutes: 8,
                text: "Melegítsd elő a sütőt 205 °C-ra. A céklát vágd karcsúbb gerezdekre, hogy a répával és paszternákkal egyszerre puhuljon meg."
              },
              {
                heading: "Összeforgatás rozmaringos olajjal",
                minutes: 4,
                text: "Terítsd tepsire a zöldségeket és a csicseriborsót, majd forgasd át olívaolajjal, rozmaringgal, sóval és borssal."
              }
            ]
          },
          {
            title: "Tepsis sütés",
            minutes: 28,
            steps: [
              {
                heading: "Karamellizálás magas hőfokon",
                minutes: 28,
                text: "Süsd 205 °C-on 28 percig, félidőben átforgatva, amíg a gyökerek édesre puhulnak, a csicseriborsó pedig ropogós lesz."
              }
            ]
          },
          {
            title: "Vérnarancsos tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Narancsgerezdek és tahini",
                minutes: 5,
                text: "Filézd ki a vérnarancs gerezdjeit, a kifacsart levével keverd folyósra a tahinit, és tálald a meleg sült zöldségek tetején."
              }
            ]
          }
        ]
      }
    },

    {
      id: "winter-red-cabbage-chestnut-apple-braise",
      category: "seasonal",
      season: "winter",
      image: "./images/winter-red-cabbage-chestnut.jpg",
      complexity: 3,
      price: 2,
      totalMinutes: 45,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Warm Braised Red Cabbage with Roasted Chestnuts, Apple & Lentils",
        excerpt:
          "Spiced winter red cabbage slowly braised with tart apple, whole roasted chestnuts, brown lentils, and apple cider vinegar.",
        description: [
          "December and January call for deep, aromatic braises. Shredded red cabbage cooked gently with tart orchard apple, caraway, and apple cider vinegar retains jewel-purple anthocyanins while turning meltingly tender without refined sugar.",
          "Folding in whole roasted chestnuts and earthy brown lentils transforms a classic Central European winter side dish into a complete, warming plant-based main course."
        ],
        highlights: ["Festive Winter Comfort", "Antioxidant Anthocyanins", "Refined-Sugar-Free"],
        ingredients: [
          { name: "Red cabbage, finely shredded", qty: 360, unit: "g" },
          { name: "Cooked peeled whole chestnuts, halved", qty: 140, unit: "g" },
          { name: "Cooked brown or green lentils", qty: 160, unit: "g" },
          { name: "Tart apple, cored & diced", qty: 1, unit: "pc" },
          { name: "Red onion, thinly sliced", qty: 1, unit: "pc" },
          { name: "Apple cider vinegar", qty: 1.5, unit: "tbsp" },
          { name: "Vegetable stock", qty: 120, unit: "ml" },
          { name: "Caraway seeds, cinnamon pinch & olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Shredding Cabbage & Apple",
            minutes: 10,
            steps: [
              {
                heading: "Finely shred red cabbage & slice onion",
                minutes: 7,
                text: "Quarter, core, and finely shred the red cabbage; thinly slice the red onion and dice the tart apple."
              },
              {
                heading: "Halve roasted chestnuts",
                minutes: 3,
                text: "Halve the peeled roasted chestnuts roughly so they catch the savoury braising juices."
              }
            ]
          },
          {
            title: "Aromatic Winter Braise",
            minutes: 30,
            steps: [
              {
                heading: "Soften onion with caraway",
                minutes: 5,
                text: "Warm olive oil in a heavy lidded pot, sauté red onion with caraway seeds and a whisper of cinnamon for 5 minutes."
              },
              {
                heading: "Braise cabbage & apple gently",
                minutes: 25,
                text: "Add shredded red cabbage, apple, apple cider vinegar, and stock. Cover tightly and braise on low heat for 25 minutes until tender and glossy."
              }
            ]
          },
          {
            title: "Chestnut & Lentil Finish",
            minutes: 5,
            steps: [
              {
                heading: "Warm chestnuts & lentils through",
                minutes: 5,
                text: "Fold the roasted chestnuts and cooked lentils into the pot for 5 minutes until piping hot and serve in deep warm bowls."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Téli párolt lilakáposzta sült gesztenyével, almával és lencsével",
        excerpt:
          "Köménymaggal és fahéjjal lassan párolt téli lilakáposzta savanykás almával, sült szelídgesztenyével és barna lencsével.",
        description: [
          "A decemberi és januári esték egyik legotthonosabb illata a párolt lilakáposzta: finomított kristálycukor helyett savanykás alma és almaecet adja természetes édességét és ragyogó bíborszínét.",
          "A beleforgatott puha sült gesztenye és a tartalmas barna lencse a klasszikus köretet önálló, laktató és rostgazdag téli főétellé emeli."
        ],
        highlights: ["Ünnepi téli ízek", "Antioxidánsokban gazdag", "Hozzáadott cukor nélkül"],
        ingredients: [
          { name: "Lilakáposzta, vékonyra gyalulva", qty: 360, unit: "g" },
          { name: "Sült, pucolt szelídgesztenye, felezve", qty: 140, unit: "g" },
          { name: "Főtt barna lencse", qty: 160, unit: "g" },
          { name: "Savanykás alma, felkockázva", qty: 1, unit: "db" },
          { name: "Lilahagyma, vékonyra szeletelve", qty: 1, unit: "db" },
          { name: "Almaecet", qty: 1.5, unit: "ek" },
          { name: "Zöldségalaplé", qty: 120, unit: "ml" },
          { name: "Fűszerkömény, csipet fahéj és olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Gyalulás és előkészítés",
            minutes: 10,
            steps: [
              {
                heading: "A káposzta és az alma felvágása",
                minutes: 7,
                text: "Gyaluld vékonyra a lilakáposztát, szeleteld fel a hagymát, és kockázd fel az almát."
              },
              {
                heading: "A gesztenye előkészítése",
                minutes: 3,
                text: "Vágd félbe a pucolt sült gesztenyeszemeket."
              }
            ]
          },
          {
            title: "Illatos téli párolás",
            minutes: 30,
            steps: [
              {
                heading: "Hagyma és fűszerek pirítása",
                minutes: 5,
                text: "Olívaolajon fonnyaszd meg a hagymát a köménymaggal és leheletnyi fahéjjal 5 perc alatt."
              },
              {
                heading: "Lassú párolás fedő alatt",
                minutes: 25,
                text: "Add hozzá a lilakáposztát, az almát, az almaecetet és az alaplevet, majd lefedve, kis lángon párold 25 percig."
              }
            ]
          },
          {
            title: "Gesztenyés-lencsés befejezés",
            minutes: 5,
            steps: [
              {
                heading: "Átmelegítés és tálalás",
                minutes: 5,
                text: "Forgasd bele a sült gesztenyét és a főtt lencsét 5 percre, amíg átforrósodnak, és melegen tálald."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       +2 BOWLS (completing 4 Bowls)
       ====================================================================== */
    {
      id: "mediterranean-farro-grilled-prawn-bowl",
      category: "bowls",
      image: "./images/farro-grilled-prawn-bowl.jpg",
      complexity: 3,
      price: 3,
      totalMinutes: 30,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Garlic-Lemon Grilled Prawn, Farro, Cucumber & Kalamata Bowl",
        excerpt:
          "Plump lemon-oregano seared king prawns resting over chewy whole-grain farro, cherry tomatoes, cucumber, Kalamata olives, and parsley.",
        description: [
          "Ancient whole-grain farro (emmer/spelt wheat) offers a satisfying chewy bite and abundant magnesium and fibre, soaking up lemon juice and extra virgin olive oil without turning soggy.",
          "Topped with fast-seared garlic-lemon prawns rich in lean protein and selenium, plus crisp Mediterranean salad vegetables, it feels coastal, bright, and restorative."
        ],
        highlights: ["Ancient Farro Grain", "Lean Seafood Protein", "Mediterranean Bowl"],
        ingredients: [
          { name: "Raw peeled king prawns, deveined", qty: 260, unit: "g" },
          { name: "Pearled farro or spelt grain, rinsed", qty: 140, unit: "g" },
          { name: "Cherry tomatoes, halved", qty: 140, unit: "g" },
          { name: "Crisp cucumber, diced", qty: 120, unit: "g" },
          { name: "Pitted Kalamata olives, sliced", qty: 40, unit: "g" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Fresh lemon juice & zest", qty: 2, unit: "tbsp" },
          { name: "Fresh flat-leaf parsley & oregano", qty: 3, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Simmering Farro & Vegetable Prep",
            minutes: 18,
            steps: [
              {
                heading: "Simmer farro until al dente",
                minutes: 15,
                text: "Boil the rinsed farro in salted water for 15 to 18 minutes until tender with a pleasant chew, then drain."
              },
              {
                heading: "Chop Mediterranean vegetables",
                minutes: 3,
                text: "Meanwhile halve cherry tomatoes, dice cucumber, slice Kalamata olives, and chop parsley."
              }
            ]
          },
          {
            title: "Flash-Searing Garlic-Lemon Prawns",
            minutes: 7,
            steps: [
              {
                heading: "Sear prawns 2 minutes per side",
                minutes: 7,
                text: "Pat prawns dry, toss with garlic, lemon zest, and oregano, and sear in half a tablespoon of olive oil over high heat for 2 minutes per side until pink and lightly charred."
              }
            ]
          },
          {
            title: "Coastal Bowl Assembly",
            minutes: 5,
            steps: [
              {
                heading: "Dress farro & arrange prawns",
                minutes: 5,
                text: "Toss warm farro with remaining olive oil, lemon juice, and parsley, divide into bowls with tomatoes, cucumber, and olives, and crown with warm prawns."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Citromos-fokhagymás garnélatál tönkölybúzával, uborkával és olívával",
        excerpt:
          "Fokhagymás-oregánós sült királygarnéla pergős hántolt tönkölybúzán, koktélparadicsommal, roppanós uborkával és kalamata olívával.",
        description: [
          "Az ősi tönkölybúza (farro) kellemesen harapható textúrája, magas magnézium- és rosttartalma kiváló alapot ad a könnyű mediterrán tálakhoz.",
          "A forró serpenyőben percek alatt rózsaszínűre sütött, sovány fehérjében és szelénben gazdag citromos-fokhagymás garnélával üde, tengerparti hangulatú ebéd."
        ],
        highlights: ["Ősi tönkölybúza", "Sovány tengeri fehérje", "Mediterrán tál"],
        ingredients: [
          { name: "Pucolt nyers királygarnéla", qty: 260, unit: "g" },
          { name: "Hántolt tönkölybúza, átmosva", qty: 140, unit: "g" },
          { name: "Koktélparadicsom, félbevágva", qty: 140, unit: "g" },
          { name: "Kígyóuborka, kockázva", qty: 120, unit: "g" },
          { name: "Magozott kalamata olívabogyó, karikázva", qty: 40, unit: "g" },
          { name: "Fokhagymagerezd, finomra vágva", qty: 2, unit: "gerezd" },
          { name: "Friss citromlé és citromhéj", qty: 2, unit: "ek" },
          { name: "Friss petrezselyem és oregánó", qty: 3, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "A tönköly főzése és a zöldségek",
            minutes: 18,
            steps: [
              {
                heading: "A tönkölybúza pergősre főzése",
                minutes: 15,
                text: "Főzd a tönkölyt enyhén sós vízben 15–18 percig haraphatóra, majd szűrd le."
              },
              {
                heading: "Zöldségek darabolása",
                minutes: 3,
                text: "Felezd el a paradicsomot, kockázd az uborkát, karikázd az olívát, és aprítsd a petrezselymet."
              }
            ]
          },
          {
            title: "A garnéla villámsütése",
            minutes: 7,
            steps: [
              {
                heading: "Sütés oldalanként 2 percig",
                minutes: 7,
                text: "Forgasd össze a szárazra törölt garnélát a fokhagymával, citromhéjjal és oregánóval, majd forró olívaolajon oldalanként 2 perc alatt süsd rózsaszínűre."
              }
            ]
          },
          {
            title: "A tál összeállítása",
            minutes: 5,
            steps: [
              {
                heading: "Citromos ízesítés és tálalás",
                minutes: 5,
                text: "Forgasd a meleg tönkölybe a citromlevet, olívaolajat és petrezselymet, halmozd tálakba a zöldségekkel, a tetejére pedig ültesd a garnélákat."
              }
            ]
          }
        ]
      }
    },

    {
      id: "crispy-tofu-forbidden-black-rice-bowl",
      category: "bowls",
      image: "./images/crispy-tofu-black-rice-bowl.jpg",
      complexity: 3,
      price: 2,
      totalMinutes: 35,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Sesame-Ginger Crispy Tofu, Avocado & Forbidden Black Rice Bowl",
        excerpt:
          "Golden pan-crisped organic tofu glazed in ginger-tamari over anthocyanin-rich black rice, julienned carrots, steamed edamame, and avocado.",
        description: [
          "Heirloom forbidden black rice owes its deep indigo hue to the same protective anthocyanin antioxidants found in wild blueberries, alongside a subtly sweet, nutty aroma.",
          "Pressing firm organic tofu dry before pan-searing creates shattering golden corners that catch a light ginger-lime tamari glaze without deep frying."
        ],
        highlights: ["100% Plant-Based", "Anthocyanin Black Rice", "Complete Soy Protein"],
        ingredients: [
          { name: "Firm organic tofu, pressed & cubed 2 cm", qty: 260, unit: "g" },
          { name: "Cooked warm black (forbidden) rice", qty: 260, unit: "g" },
          { name: "Shelled edamame beans, steamed", qty: 110, unit: "g" },
          { name: "Carrot, cut into fine matchsticks", qty: 100, unit: "g" },
          { name: "Ripe avocado, sliced", qty: 0.5, unit: "pc" },
          { name: "Fresh ginger, grated", qty: 1, unit: "tbsp" },
          { name: "Reduced-sodium tamari & lime juice", qty: 2, unit: "tbsp" },
          { name: "Arrowroot or cornstarch (thin dusting)", qty: 1, unit: "tsp" },
          { name: "Avocado oil & toasted sesame seeds", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Pressing Tofu & Julienne Prep",
            minutes: 10,
            steps: [
              {
                heading: "Press & cube firm tofu",
                minutes: 6,
                text: "Wrap tofu in a clean kitchen towel under a heavy board for 5 minutes to expel water, cut into 2 cm cubes, and dust lightly with 1 teaspoon starch."
              },
              {
                heading: "Julienne carrot & grate ginger",
                minutes: 4,
                text: "Cut the carrot into crisp matchsticks, slice the avocado, and whisk grated ginger with tamari and lime juice."
              }
            ]
          },
          {
            title: "Pan-Crisping & Glazing Tofu",
            minutes: 18,
            steps: [
              {
                heading: "Crisp tofu cubes on all sides",
                minutes: 14,
                text: "Sear tofu in avocado oil in a non-stick skillet over medium-high heat for 12 to 14 minutes, turning every few minutes until golden on all faces."
              },
              {
                heading: "Glaze with ginger-tamari",
                minutes: 4,
                text: "Lower heat, pour in the ginger-lime tamari mixture, and toss for 2 minutes until glossy."
              }
            ]
          },
          {
            title: "Black Rice Bowl Composition",
            minutes: 7,
            steps: [
              {
                heading: "Arrange over warm black rice",
                minutes: 7,
                text: "Spoon warm black rice into bowls, arrange carrot matchsticks, green edamame, avocado slices, and glazed crispy tofu around the top, and finish with sesame seeds."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Szezámos-gyömbéres ropogós tofu fekete rizzsel és friss zöldségekkel",
        excerpt:
          "Aranybarnára pirított, gyömbéres-tamaris bio tofukockák antioxidánsokban gazdag fekete rizsen, sárgarépával, edamame babbal és avokádóval.",
        description: [
          "A tiltott fekete rizs mély indigószínét ugyanazok a védő antocianin antioxidánsok adják, mint az erdei áfonyáét, miközben kellemesen diós aromájú.",
          "A konyharuhával szárazra préselt kemény tofu kevés olajon is ropogós kérget kap, amely magába zárja a friss gyömbéres-lime-os szójamáz ízét."
        ],
        highlights: ["100% növényi", "Antioxidáns fekete rizs", "Teljes értékű fehérje"],
        ingredients: [
          { name: "Kemény bio tofu, lepréselve és 2 cm-esre kockázva", qty: 260, unit: "g" },
          { name: "Főtt, meleg fekete rizs", qty: 260, unit: "g" },
          { name: "Párolt zöld edamame szójabab", qty: 110, unit: "g" },
          { name: "Sárgarépa, vékony gyufaszálra vágva", qty: 100, unit: "g" },
          { name: "Érett avokádó, szeletelve", qty: 0.5, unit: "db" },
          { name: "Friss gyömbér, reszelve", qty: 1, unit: "ek" },
          { name: "Csökkentett sótartalmú tamari és lime-lé", qty: 2, unit: "ek" },
          { name: "Étkezési keményítő (vékony bevonathoz)", qty: 1, unit: "tk" },
          { name: "Olaj és pirított szezámmag", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A tofu préselése és zöldségek",
            minutes: 10,
            steps: [
              {
                heading: "Préselés és kockázás",
                minutes: 6,
                text: "Itasd szárazra a tofut tiszta konyharuhában 5 perc alatt, vágd kockákra, és forgasd meg leheletnyi keményítőben."
              },
              {
                heading: "Répa csíkozása és gyömbéres pác",
                minutes: 4,
                text: "Csíkozd fel a sárgarépát, szeleteld az avokádót, és keverd össze a gyömbért a tamarival meg a lime-lével."
              }
            ]
          },
          {
            title: "A tofu ropogósra pirítása",
            minutes: 18,
            steps: [
              {
                heading: "Körbepirítás serpenyőben",
                minutes: 14,
                text: "Tapadásmentes serpenyőben közepesen erős lángon pirítsd a tofut 12–14 percig, forgatva, amíg minden oldala aranybarna lesz."
              },
              {
                heading: "Gyömbéres fényezés",
                minutes: 4,
                text: "Vedd lejjebb a hőt, öntsd rá a gyömbéres-lime-os szószt, és 2 perc alatt forgasd fényesre."
              }
            ]
          },
          {
            title: "Tálalás fekete rizsen",
            minutes: 7,
            steps: [
              {
                heading: "Kompozíció és szezámmag",
                minutes: 7,
                text: "Oszd tálakba a meleg fekete rizst, rendezd rá a répát, az edamame babot, az avokádót és a ropogós tofut, végül szórd meg szezámmaggal."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       NEW CATEGORY: EGG (4 DISHES)
       ====================================================================== */
    {
      id: "green-shakshuka-spinach-herbs-feta",
      category: "egg",
      image: "./images/egg-green-shakshuka.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 25,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Vibrant Green Shakshuka with Spinach, Sweet Leeks, Dill & Feta",
        excerpt:
          "Free-range eggs gently poached inside a fragrant emerald skillet of melted leeks, baby spinach, courgette, fresh dill, cumin, and sheep's feta.",
        description: [
          "A verdant springtime cousin to tomato shakshuka, this iron-packed skillet melts sweet sliced leeks and courgette with cumin before folding in mountains of baby spinach, parsley, and dill.",
          "Nestling pasture-raised eggs directly into the hot greens under a lid cooks the whites tender while keeping the golden yolks liquid and velvety."
        ],
        highlights: ["High Choline & Iron", "One-Skillet Brunch", "Vegetarian"],
        ingredients: [
          { name: "Free-range eggs", qty: 4, unit: "pcs" },
          { name: "Tender leek (white & light green), thinly sliced", qty: 1, unit: "pc" },
          { name: "Small courgette, coarsely grated", qty: 140, unit: "g" },
          { name: "Fresh baby spinach leaves", qty: 160, unit: "g" },
          { name: "Fresh dill & parsley, chopped", qty: 4, unit: "tbsp" },
          { name: "Sheep's feta cheese, crumbled", qty: 50, unit: "g" },
          { name: "Garlic clove & ground cumin", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Slicing Leeks & Herb Prep",
            minutes: 8,
            steps: [
              {
                heading: "Wash & slice leek thinly",
                minutes: 5,
                text: "Halve the leek lengthwise, rinse away any grit, and slice into thin half-moons; coarsely grate the courgette."
              },
              {
                heading: "Chop dill & parsley",
                minutes: 3,
                text: "Finely chop the fresh dill and flat-leaf parsley."
              }
            ]
          },
          {
            title: "Melting Greens Base",
            minutes: 10,
            steps: [
              {
                heading: "Sweat leek & courgette with cumin",
                minutes: 6,
                text: "Warm olive oil in a lidded skillet over medium heat and soften leek, courgette, garlic, and cumin for 6 minutes without browning."
              },
              {
                heading: "Wilt baby spinach & herbs",
                minutes: 4,
                text: "Fold in baby spinach and half the herbs in handfuls for 4 minutes with 2 tablespoons water until lush and saucy."
              }
            ]
          },
          {
            title: "Gentle Egg Poaching in Greens",
            minutes: 7,
            steps: [
              {
                heading: "Make four wells & simmer covered",
                minutes: 7,
                text: "Make 4 shallow wells in the greens, crack an egg into each, scatter feta around, cover with a lid, and cook on low for 5 to 6 minutes until whites set and yolks stay runny; scatter remaining dill."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Zöld shakshuka spenóttal, póréhagymával, kaporral és fetával",
        excerpt:
          "Krémesre fonnyasztott póréhagymás, bébispenótos, cukkinis és friss kapros zöld ágyban kíméletesen buggyantott szabadtartású tojások fetával.",
        description: [
          "A klasszikus paradicsomos shakshuka üde, vasban és folsavban gazdag zöld változata: az édeskés póréhagymát és a reszelt cukkinit római köménnyel pároljuk puhára, majd bőséges bébispenóttal és friss kaporral sűrítjük.",
          "A zöld fészkekbe ütött tojások fedő alatt pár perc alatt megszilárdulnak, miközben a sárgájuk lágyan krémes marad."
        ],
        highlights: ["Kolinban és vasban gazdag", "Egyserpenyős fogás", "Vegetáriánus"],
        ingredients: [
          { name: "Friss szabadtartású tojás", qty: 4, unit: "db" },
          { name: "Zsenge póréhagyma, vékony félkarikákra vágva", qty: 1, unit: "szál" },
          { name: "Kisebb cukkini, nagy lyukon lereszelve", qty: 140, unit: "g" },
          { name: "Friss bébispenót", qty: 160, unit: "g" },
          { name: "Friss kapor és petrezselyem, aprítva", qty: 4, unit: "ek" },
          { name: "Juhfeta sajt, morzsolva", qty: 50, unit: "g" },
          { name: "Fokhagyma és őrölt római kömény", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Póréhagyma és zöldfűszerek előkészítése",
            minutes: 8,
            steps: [
              {
                heading: "Szeletelés és reszelés",
                minutes: 5,
                text: "Mosd át és vágd vékonyra a póréhagymát, a cukkinit pedig reszeld le nagy lyukú reszelőn."
              },
              {
                heading: "Kapor és petrezselyem aprítása",
                minutes: 3,
                text: "Aprítsd finomra a friss kaprot és a petrezselyemzöldet."
              }
            ]
          },
          {
            title: "A zöld alap párolása",
            minutes: 10,
            steps: [
              {
                heading: "A póré és a cukkini puhítása",
                minutes: 6,
                text: "Olívaolajon párold puhára a póréhagymát, a cukkinit, a fokhagymát és a római köményt 6 perc alatt."
              },
              {
                heading: "A bébispenót fonnyasztása",
                minutes: 4,
                text: "Forgasd bele a spenótot és a zöldfűszerek felét 2 evőkanál vízzel 4 perc alatt."
              }
            ]
          },
          {
            title: "A tojások lágy megfőzése",
            minutes: 7,
            steps: [
              {
                heading: "Fészkek készítése és fedő alatti gőzölés",
                minutes: 7,
                text: "Formázz 4 mélyedést a zöld alapba, üsd bele a tojásokat, szórd köré a fetát, és lefedve, kis lángon főzd 5–6 percig, amíg a fehérje megdermed, a sárgája pedig lágy marad."
              }
            ]
          }
        ]
      }
    },

    {
      id: "mediterranean-roasted-pepper-sweet-potato-frittata",
      category: "egg",
      image: "./images/egg-sweet-potato-frittata.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 32,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Oven-Baked Sweet Potato, Roasted Pepper & Goat Cheese Frittata",
        excerpt:
          "Custardy golden pasture-raised egg frittata studded with tender sweet potato cubes, sweet roasted red peppers, baby rocket, and soft goat cheese.",
        description: [
          "Finishing a frittata gently in a moderate oven rather than flipping it over fierce stovetop heat keeps the egg custard remarkably light, soufflé-soft, and evenly cooked.",
          "Slow-digesting sweet potato cubes make it substantial enough for dinner or next-day lunchboxes alongside crisp green leaves."
        ],
        highlights: ["Gluten-Free", "Meal-Prep Friendly", "Complete Protein"],
        ingredients: [
          { name: "Free-range eggs", qty: 5, unit: "pcs" },
          { name: "Milk or unsweetened almond milk", qty: 40, unit: "ml" },
          { name: "Sweet potato, peeled & cut into 1 cm dice", qty: 180, unit: "g" },
          { name: "Roasted red bell pepper, sliced", qty: 100, unit: "g" },
          { name: "Soft goat cheese (or light feta)", qty: 45, unit: "g" },
          { name: "Baby spinach or rocket", qty: 45, unit: "g" },
          { name: "Fresh thyme or chives", qty: 1, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Dicing Sweet Potato & Whisking Custard",
            minutes: 8,
            steps: [
              {
                heading: "Finely dice sweet potato",
                minutes: 5,
                text: "Preheat oven to 185 °C. Cut the sweet potato into small 1 cm cubes and slice the roasted red pepper."
              },
              {
                heading: "Whisk eggs gently",
                minutes: 3,
                text: "Whisk the eggs with milk, fresh thyme, sea salt, and black pepper until combined without over-aerating."
              }
            ]
          },
          {
            title: "Skillet Softening & Oven Bake",
            minutes: 20,
            steps: [
              {
                heading: "Sauté sweet potato cubes tender",
                minutes: 8,
                text: "Cook the sweet potato cubes in olive oil inside a 22 cm ovenproof skillet covered for 8 minutes until tender, then stir in roasted peppers and greens."
              },
              {
                heading: "Pour eggs, dot goat cheese & bake",
                minutes: 12,
                text: "Pour in the seasoned eggs, dot soft goat cheese across the surface, and bake at 185 °C for 12 minutes until just set in the centre."
              }
            ]
          },
          {
            title: "Resting & Wedge Slicing",
            minutes: 4,
            steps: [
              {
                heading: "Cool slightly & cut into wedges",
                minutes: 4,
                text: "Let rest 4 minutes so the frittata slices cleanly into golden wedges."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sütőben sült édesburgonyás, sült paprikás és kecskesajtos frittata",
        excerpt:
          "Sütőben habos-aranylóra sült olasz tojáslepény puha édesburgonya-kockákkal, édes sült kápia paprikával, spenóttal és lágy kecskesajttal.",
        description: [
          "Ha a frittatát mérsékelt sütőben fejezzük be, megfordítás nélkül is egyenletesen átsül, belül pedig felfújtszerűen könnyű és szaftos marad.",
          "Az édesburgonya lassú felszívódású szénhidrátjaival tápláló ebédre, vacsorára vagy akár másnapi dobozolható ételnek is kitűnő."
        ],
        highlights: ["Gluténmentes", "Előre is elkészíthető", "Teljes értékű fehérje"],
        ingredients: [
          { name: "Szabadtartású tojás", qty: 5, unit: "db" },
          { name: "Tej vagy cukrozatlan növényi tej", qty: 40, unit: "ml" },
          { name: "Édesburgonya, 1 cm-es apró kockákra vágva", qty: 180, unit: "g" },
          { name: "Sült kápia paprika, csíkozva", qty: 100, unit: "g" },
          { name: "Lágy kecskesajt (vagy feta)", qty: 45, unit: "g" },
          { name: "Friss bébispenót vagy rukkola", qty: 45, unit: "g" },
          { name: "Friss kakukkfű vagy snidling", qty: 1, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Édesburgonya kockázása és tojások felverése",
            minutes: 8,
            steps: [
              {
                heading: "Apró kockázás",
                minutes: 5,
                text: "Melegítsd elő a sütőt 185 °C-ra. Kockázd apróra az édesburgonyát, és csíkozd fel a sült paprikát."
              },
              {
                heading: "A tojások elkeverése",
                minutes: 3,
                text: "Verd fel a tojásokat a tejjel, a kakukkfűvel, sóval és borssal."
              }
            ]
          },
          {
            title: "Elősütés és sütőben sütés",
            minutes: 20,
            steps: [
              {
                heading: "Az édesburgonya megpuhítása",
                minutes: 8,
                text: "Sütőbe tehető serpenyőben, olívaolajon, fedő alatt párold puhára az édesburgonyát 8 perc alatt, majd forgasd hozzá a paprikát és a spenótot."
              },
              {
                heading: "Sütés kecskesajttal",
                minutes: 12,
                text: "Öntsd rá a tojást, morzsold a tetejére a kecskesajtot, és süsd 185 °C-on 12 percig, amíg a közepe is épp megszilárdul."
              }
            ]
          },
          {
            title: "Pihentetés és szeletelés",
            minutes: 4,
            steps: [
              {
                heading: "Cikkekre vágás",
                minutes: 4,
                text: "Pihentesd 4 percig, majd vágd szép szeletekre és tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "turkish-cilbir-poached-eggs-garlic-yogurt",
      category: "egg",
      image: "./images/egg-turkish-cilbir.jpg",
      complexity: 3,
      price: 1,
      totalMinutes: 18,
      prepMinutes: 6,
      defaultServings: 2,
      en: {
        title: "Turkish Çılbır: Soft-Poached Eggs over Garlic-Dill Greek Yoghurt",
        excerpt:
          "Silky poached free-range eggs nestled on room-temperature garlicky Greek yoghurt, drizzled with warm paprika-infused olive oil and fresh dill.",
        description: [
          "Served across Anatolian homes for centuries, Çılbır turns humble eggs and thick strained yoghurt into an extraordinary high-protein dish in under twenty minutes.",
          "Using warm extra virgin olive oil infused briefly with sweet paprika and Aleppo pepper instead of clarified butter keeps the lipid profile clean and heart-friendly."
        ],
        highlights: ["30g+ Protein", "Probiotic Yoghurt", "Under 20 Minutes"],
        ingredients: [
          { name: "Very fresh free-range eggs", qty: 4, unit: "pcs" },
          { name: "Thick strained Greek yoghurt (at room temp)", qty: 240, unit: "g" },
          { name: "Small garlic clove, finely grated", qty: 1, unit: "clove" },
          { name: "Fresh dill & mint, chopped", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Sweet smoked paprika & mild chilli flakes", qty: 0.75, unit: "tsp" },
          { name: "White vinegar (for poaching water)", qty: 1, unit: "tsp" },
          { name: "Toasted whole-grain sourdough slices", qty: 2, unit: "slices" }
        ],
        sections: [
          {
            title: "Tempering Garlic-Herb Yoghurt",
            minutes: 6,
            steps: [
              {
                heading: "Stir room-temp garlic yoghurt",
                minutes: 6,
                text: "Whisk the Greek yoghurt with finely grated garlic, half the chopped dill, and a pinch of sea salt; let stand at room temperature so it does not chill the eggs."
              }
            ]
          },
          {
            title: "Warm Paprika Oil & Gentle Poaching",
            minutes: 9,
            steps: [
              {
                heading: "Infuse warm olive oil with paprika",
                minutes: 3,
                text: "Warm olive oil gently over low heat for 1 minute, remove from stove, and swirl in sweet paprika and chilli flakes so they bloom ruby-red without scorching."
              },
              {
                heading: "Poach eggs for 3 minutes",
                minutes: 6,
                text: "In barely simmering water with vinegar, poach the eggs for 3 to 3.5 minutes until whites are tender and yolks molten; drain on paper towel."
              }
            ]
          },
          {
            title: "Swirling & Serving",
            minutes: 3,
            steps: [
              {
                heading: "Swirl yoghurt, nestle eggs & drizzle",
                minutes: 3,
                text: "Swoosh the garlic yoghurt onto shallow plates, rest two poached eggs in the centre, spoon ruby paprika olive oil over top, scatter dill, and serve with toasted sourdough."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Török Çılbır: buggyantott tojás fokhagymás-kapros görögjoghurton",
        excerpt:
          "Lágyan folyós sárgájú buggyantott tojások szobahőmérsékletű fokhagymás görögjoghurtágyon, meleg fűszerpaprikás olívaolajjal és kaporral.",
        description: [
          "Az évszázados anatóliai reggeli és könnyű vacsora, a Çılbır egyszerű tojásból és sűrű görögjoghurtból tíz-tizenöt perc alatt teremt éttermi élményt.",
          "Olvasztott vaj helyett langyos, édesnemes paprikával és enyhe chilivel illatosított extra szűz olívaolajat csorgatunk a tetejére, kovászos kenyérrel tálalva."
        ],
        highlights: ["Magas fehérje", "Élőflórás joghurt", "20 perc alatt kész"],
        ingredients: [
          { name: "Nagyon friss szabadtartású tojás", qty: 4, unit: "db" },
          { name: "Sűrű görögjoghurt (szobahőmérsékleten)", qty: 240, unit: "g" },
          { name: "Kis gerezd fokhagyma, finomra reszelve", qty: 1, unit: "gerezd" },
          { name: "Friss kapor és menta, aprítva", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Édes füstölt paprika és enyhe chilipelyhek", qty: 0.75, unit: "tk" },
          { name: "Fehérborecet (a főzővízbe)", qty: 1, unit: "tk" },
          { name: "Pirított teljes kiőrlésű kovászos kenyér", qty: 2, unit: "szelet" }
        ],
        sections: [
          {
            title: "A fokhagymás joghurt kikeverése",
            minutes: 6,
            steps: [
              {
                heading: "Ízesítés és temperálás",
                minutes: 6,
                text: "Keverd össze a görögjoghurtot a reszelt fokhagymával, a kapor felével és csipet sóval, és hagyd szobahőmérsékletűre enyhülni."
              }
            ]
          },
          {
            title: "Paprikás olívaolaj és buggyantás",
            minutes: 9,
            steps: [
              {
                heading: "Fűszeres olaj készítése",
                minutes: 3,
                text: "Langyosítsd meg az olívaolajat kis lángon, húzd le a tűzről, majd keverd bele a paprikát és a chilit, hogy rubinvörös színt adjon."
              },
              {
                heading: "A tojások buggyantása",
                minutes: 6,
                text: "Gyöngyöző, ecetes vízben főzd a tojásokat 3–3,5 percig lágyra, majd szűrőkanállal emeld ki és csepegtesd le."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Joghurtágy és paprikás locsolás",
                minutes: 3,
                text: "Simítsd a joghurtot mélyebb tányérokba, ültesd rá a buggyantott tojásokat, csorgasd meg a paprikás olívaolajjal, szórd meg kaporral, és pirítóssal kínáld."
              }
            ]
          }
        ]
      }
    },

    {
      id: "fine-herb-mushroom-french-omelette",
      category: "egg",
      image: "./images/egg-herb-mushroom-omelette.jpg",
      complexity: 3,
      price: 2,
      totalMinutes: 16,
      prepMinutes: 6,
      defaultServings: 2,
      en: {
        title: "Soft French Fine-Herb Omelette with Sautéed Shiitake & Chives",
        excerpt:
          "Pale golden rolled French omelette infused with chives, tarragon, and parsley, folded around warm thyme-seared shiitake mushrooms.",
        description: [
          "A true French fines herbes omelette cooks in under two minutes over moderate heat with constant gentle stirring, producing small silky curds without tough brown crusting.",
          "Filled with meaty golden shiitake mushrooms rich in beta-glucans and B-vitamins, it feels refined, feather-light, and deeply nourishing."
        ],
        highlights: ["16-Minute Classic", "Low-Carb Whole Food", "Rich in Vitamin D"],
        ingredients: [
          { name: "Free-range eggs", qty: 5, unit: "pcs" },
          { name: "Shiitake or cremini mushrooms, thinly sliced", qty: 180, unit: "g" },
          { name: "Fresh chives, parsley & tarragon, minced", qty: 3, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Fresh thyme leaves", qty: 1, unit: "tsp" },
          { name: "Baby watercress or rocket (side garnish)", qty: 40, unit: "g" },
          { name: "Lemon wedge, sea salt & white pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Mincing Fines Herbes & Mushrooms",
            minutes: 6,
            steps: [
              {
                heading: "Slice mushrooms & mince herbs",
                minutes: 4,
                text: "Thinly slice the shiitake caps and finely mince the chives, parsley, and tarragon."
              },
              {
                heading: "Beat eggs with fine herbs",
                minutes: 2,
                text: "Beat the eggs smoothly with a fork along with two-thirds of the minced herbs, salt, and pepper."
              }
            ]
          },
          {
            title: "Searing the Shiitake Filling",
            minutes: 6,
            steps: [
              {
                heading: "Sauté mushrooms golden with thyme",
                minutes: 6,
                text: "Sauté sliced mushrooms in half the olive oil over medium-high heat for 5 to 6 minutes with thyme until golden; transfer to a warm bowl."
              }
            ]
          },
          {
            title: "Rolling the Soft Omelette",
            minutes: 4,
            steps: [
              {
                heading: "Stir gentle curds & fold over mushrooms",
                minutes: 4,
                text: "In a clean 20 cm non-stick pan over medium-low heat with remaining oil, cook half the eggs per portion, stirring small curds for 60 seconds, spoon warm mushrooms across, roll cleanly onto a warm plate, and dust with chives and side greens."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Lágy zöldfűszeres francia omlett pirított gombával és snidlinggel",
        excerpt:
          "Selymesre hajtogatott, snidlinges-tárkonyos francia fines herbes omlett kakukkfűvel pirított aromás shiitake és barna csiperkegombával töltve.",
        description: [
          "Az igazi francia omlett titka a mérsékelt hőfok és a folyamatos, finom keverés: két perc alatt krémesen lágy marad kívül-belül, száraz barna kéreg nélkül.",
          "Az immunerősítő béta-glükánokban gazdag pirított gombákkal és friss zöldfűszerekkel töltve pehelykönnyű, mégis laktató fogás."
        ],
        highlights: ["16 perc alatt kész", "Alacsony szénhidrát", "B- és D-vitamin-forrás"],
        ingredients: [
          { name: "Szabadtartású tojás", qty: 5, unit: "db" },
          { name: "Shiitake vagy barna csiperkegomba, vékonyra szeletelve", qty: 180, unit: "g" },
          { name: "Friss snidling, petrezselyem és tárkony, finomra vágva", qty: 3, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Friss kakukkfűlevél", qty: 1, unit: "tk" },
          { name: "Zsenge rukkola vagy madársaláta mellé", qty: 40, unit: "g" },
          { name: "Citromgerezd, tengeri só és bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Gomba és zöldfűszerek aprítása",
            minutes: 6,
            steps: [
              {
                heading: "Szeletelés és finom aprítás",
                minutes: 4,
                text: "Szeleteld vékonyra a gombákat, a snidlinget, petrezselymet és tárkonyt pedig vágd egészen apróra."
              },
              {
                heading: "Tojások elkeverése",
                minutes: 2,
                text: "Villával keverd simára a tojásokat a zöldfűszerek kétharmadával, sóval és borssal."
              }
            ]
          },
          {
            title: "A gombatöltelék megpirítása",
            minutes: 6,
            steps: [
              {
                heading: "Pirítás kakukkfűvel",
                minutes: 6,
                text: "Az olívaolaj felén, magasabb hőfokon pirítsd aranybarnára a gombát a kakukkfűvel 5–6 perc alatt, majd tedd meleg tálkába."
              }
            ]
          },
          {
            title: "A lágy omlett feltekerése",
            minutes: 4,
            steps: [
              {
                heading: "Kíméletes sütés és töltés",
                minutes: 4,
                text: "Tapadásmentes serpenyőben, közepesen kis lángon süsd adagonként a tojást finoman kevergetve 1 percig, halmozd rá a gombát, hajtsd háromba, és friss snidlinggel, zöldsalátával tálald."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       NEW CATEGORY: PASTA (4 DISHES)
       ====================================================================== */
    {
      id: "whole-wheat-lemon-ricotta-asparagus-linguine",
      category: "pasta",
      image: "./images/pasta-lemon-ricotta-linguine.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 24,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Whole-Wheat Linguine with Whipped Lemon Ricotta & Crisp Asparagus",
        excerpt:
          "Nutty whole-wheat linguine glossed in a light emulsion of whey ricotta, unwaxed lemon zest, starchy pasta water, and tender green asparagus.",
        description: [
          "Combining light whey ricotta with grated lemon zest, a splash of hot starchy cooking water, and extra virgin olive oil creates an instant silky white sauce with zero heavy cream or butter.",
          "Blanching sliced green asparagus in the same boiling pot during the final two minutes of pasta cooking saves dishes while keeping the spears emerald-bright."
        ],
        highlights: ["Whole-Grain Fibre", "Creamless Silky Sauce", "One-Pot Boil"],
        ingredients: [
          { name: "Artisanal whole-wheat linguine", qty: 180, unit: "g" },
          { name: "Fresh green asparagus, sliced diagonally 4 cm", qty: 220, unit: "g" },
          { name: "Light whey ricotta cheese", qty: 120, unit: "g" },
          { name: "Unwaxed lemon (finely zested + juiced)", qty: 1, unit: "pc" },
          { name: "Grated Parmigiano-Reggiano", qty: 20, unit: "g" },
          { name: "Fresh mint or basil leaves, torn", qty: 2, unit: "tbsp" },
          { name: "Toasted pine nuts or almonds", qty: 1.5, unit: "tbsp" },
          { name: "Extra virgin olive oil & cracked black pepper", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Prepping Asparagus & Lemon Ricotta",
            minutes: 8,
            steps: [
              {
                heading: "Snap & slice green asparagus",
                minutes: 4,
                text: "Bring a pot of salted water to a boil. Snap woody ends from asparagus and slice spears into 4 cm diagonal pieces, keeping tender tips whole."
              },
              {
                heading: "Whip ricotta with lemon zest",
                minutes: 4,
                text: "Whisk the ricotta, grated parmesan, lemon zest, olive oil, and generous black pepper in a wide warm serving bowl."
              }
            ]
          },
          {
            title: "Boiling Linguine & Blanching Spears",
            minutes: 12,
            steps: [
              {
                heading: "Cook whole-wheat linguine al dente",
                minutes: 10,
                text: "Boil the whole-wheat linguine for 2 minutes less than package instructions."
              },
              {
                heading: "Drop asparagus in for final 2 minutes",
                minutes: 2,
                text: "Add sliced asparagus to the boiling pasta for the final 2 minutes, reserve a mug of cooking water, and drain."
              }
            ]
          },
          {
            title: "Silky Emulsion Toss",
            minutes: 4,
            steps: [
              {
                heading: "Emulsify with pasta water & lemon juice",
                minutes: 4,
                text: "Loosen the lemon ricotta with 60 ml hot pasta water, toss vigorously with hot linguine, asparagus, and lemon juice, and finish with herbs and toasted nuts."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Teljes kiőrlésű linguine citromos ricottával és zsenge zöldspárgával",
        excerpt:
          "Diós ízű teljes kiőrlésű linguine selymes citromhéjas ricottamártással, roppanós zöldspárgával, friss bazsalikommal és pirított magvakkal.",
        description: [
          "A könnyű savóricottát reszelt biocitromhéjjal, egy kevés keményítős tésztafőzővízzel és extra szűz olívaolajjal keverve tejszín vagy vaj nélkül is bársonyos mártást kapunk.",
          "A felszeletelt zöldspárgát az utolsó két percben közvetlenül a fövő tészta mellé dobjuk, így egyetlen fazékban, pillanatok alatt elkészül."
        ],
        highlights: ["Teljes kiőrlésű rost", "Tejszínmentes mártás", "Egyfazekas főzés"],
        ingredients: [
          { name: "Teljes kiőrlésű durum linguine", qty: 180, unit: "g" },
          { name: "Friss zöldspárga, 4 cm-es rézsútos darabokban", qty: 220, unit: "g" },
          { name: "Könnyű ricotta sajt", qty: 120, unit: "g" },
          { name: "Kezeletlen citrom héja és leve", qty: 1, unit: "db" },
          { name: "Reszelt parmezán", qty: 20, unit: "g" },
          { name: "Friss bazsalikom vagy menta, tépkedve", qty: 2, unit: "ek" },
          { name: "Pirított fenyőmag vagy mandula", qty: 1.5, unit: "ek" },
          { name: "Extra szűz olívaolaj és fekete bors", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Spárga és citromos ricotta előkészítése",
            minutes: 8,
            steps: [
              {
                heading: "A spárga darabolása",
                minutes: 4,
                text: "Forralj sós vizet. Törd le a spárga fás végeit, a szárakat pedig vágd rézsútos darabokra."
              },
              {
                heading: "A ricotta kikeverése citromhéjjal",
                minutes: 4,
                text: "Egy széles tálalótálban keverd krémesre a ricottát a parmezánnal, a citromhéjjal, az olívaolajjal és frissen őrölt borssal."
              }
            ]
          },
          {
            title: "Tésztafőzés és a spárga blansírozása",
            minutes: 12,
            steps: [
              {
                heading: "A linguine főzése al dentére",
                minutes: 10,
                text: "Főzd a teljes kiőrlésű tésztát az előírtnál 2 perccel rövidebb ideig."
              },
              {
                heading: "A spárga hozzáfőzése az utolsó 2 percben",
                minutes: 2,
                text: "Dobd a spárgát a fövő tészta mellé az utolsó 2 percre, merj ki egy csészényi főzővizet, majd szűrd le."
              }
            ]
          },
          {
            title: "Krémes összeforgatás",
            minutes: 4,
            steps: [
              {
                heading: "Emulgeálás főzővízzel",
                minutes: 4,
                text: "Lazítsd fel a ricottát 60 ml forró főzővízzel, forgasd bele a forró tésztát, a spárgát és a citromlevet, végül szórd meg zöldfűszerrel és pirított magvakkal."
              }
            ]
          }
        ]
      }
    },

    {
      id: "roasted-cherry-tomato-garlic-basil-penne",
      category: "pasta",
      image: "./images/pasta-roasted-tomato-penne.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 30,
      prepMinutes: 7,
      defaultServings: 2,
      en: {
        title: "Blistered Cherry Tomato, Sweet Garlic & Chickpea Whole-Grain Penne",
        excerpt:
          "Oven-roasted vine cherry tomatoes and sweet unpeeled garlic cloves burst into a jammy sauce tossed with whole-grain penne, chickpeas, and fresh basil.",
        description: [
          "Roasting whole cherry tomatoes at high heat concentrates their natural glutamates and sweetness into a rich ruby sauce while chickpeas crisp lightly alongside for extra plant protein.",
          "Squeezing softened roasted garlic cloves from their skins straight into the hot whole-grain penne yields mellow aromatic depth without harsh raw bite."
        ],
        highlights: ["100% Plant-Based", "High Fibre & Lycopene", "Budget Pantry"],
        ingredients: [
          { name: "Whole-grain durum penne rigate", qty: 180, unit: "g" },
          { name: "Ripe cherry tomatoes", qty: 360, unit: "g" },
          { name: "Cooked chickpeas, drained", qty: 140, unit: "g" },
          { name: "Garlic cloves (left in papery skins)", qty: 4, unit: "cloves" },
          { name: "Fresh sweet basil leaves", qty: 25, unit: "g" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Balsamic vinegar", qty: 1, unit: "tsp" },
          { name: "Chilli flakes & sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Tray Prep",
            minutes: 7,
            steps: [
              {
                heading: "Toss cherry tomatoes, chickpeas & whole garlic",
                minutes: 7,
                text: "Preheat oven to 210 °C. Combine cherry tomatoes, drained chickpeas, and skin-on garlic cloves in a baking dish with olive oil, balsamic, chilli flakes, and salt."
              }
            ]
          },
          {
            title: "Blistering Tomatoes & Boiling Penne",
            minutes: 19,
            steps: [
              {
                heading: "Roast until tomatoes burst & jam",
                minutes: 19,
                text: "Roast at 210 °C for 18 to 20 minutes while boiling the whole-grain penne al dente in salted water during the second half of roasting."
              }
            ]
          },
          {
            title: "Crushing Garlic & Basil Toss",
            minutes: 4,
            steps: [
              {
                heading: "Press sweet garlic & toss with pasta",
                minutes: 4,
                text: "Squeeze the soft roasted garlic out of its skins into the baking dish, mash half the burst tomatoes with a fork, and toss directly with hot drained penne, a splash of pasta water, and torn basil."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sült koktélparadicsomos, sült fokhagymás és bazsalikomos penne",
        excerpt:
          "Sütőben lekvárosra sült koktélparadicsom, héjában sült édeskés fokhagyma és csicseriborsó teljes kiőrlésű pennével és friss bazsalikommal.",
        description: [
          "A magas hőn megsütött egész koktélparadicsomok természetes édessége sűrű, rubinvörös mártássá koncentrálódik, miközben a mellé szórt csicseriborsó tartalmas növényi fehérjével gazdagítja a tésztát.",
          "A héjában puhára sült fokhagymagerezdeket egyszerűen kinyomjuk és szétnyomkodjuk a szószban, így lágy, krémes aromát ad."
        ],
        highlights: ["100% növényi", "Magas rost és likopin", "Pénztárcabarát"],
        ingredients: [
          { name: "Teljes kiőrlésű penne tészta", qty: 180, unit: "g" },
          { name: "Érett koktélparadicsom", qty: 360, unit: "g" },
          { name: "Főtt csicseriborsó, lecsepegtetve", qty: 140, unit: "g" },
          { name: "Fokhagymagerezd (héjában hagyva)", qty: 4, unit: "gerezd" },
          { name: "Friss bazsalikomlevél", qty: 25, unit: "g" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Balzsamecet", qty: 1, unit: "tk" },
          { name: "Chilipelyhek és tengeri só", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Tepsis előkészítés",
            minutes: 7,
            steps: [
              {
                heading: "Paradicsom, csicseriborsó és fokhagyma beforgatása",
                minutes: 7,
                text: "Melegítsd elő a sütőt 210 °C-ra. Forgasd össze sütőtálban a koktélparadicsomot, a csicseriborsót és a héjas fokhagymát az olívaolajjal, balzsamecettel, chilivel és sóval."
              }
            ]
          },
          {
            title: "Sütés és tésztafőzés",
            minutes: 19,
            steps: [
              {
                heading: "Sütés a paradicsom felrepedéséig",
                minutes: 19,
                text: "Süsd 210 °C-on 18–20 percig, közben sós vízben főzd al dentére a teljes kiőrlésű pennét."
              }
            ]
          },
          {
            title: "Sült fokhagymás-bazsalikomos összeforgatás",
            minutes: 4,
            steps: [
              {
                heading: "Krémesítés és tálalás",
                minutes: 4,
                text: "Nyomd ki a puha sült fokhagymát a héjából, villával törd össze a paradicsomok felét, majd forgasd bele a forró tésztát kevés főzővízzel és tépkedett bazsalikommal."
              }
            ]
          }
        ]
      }
    },

    {
      id: "broccoli-walnut-garlic-orecchiette",
      category: "pasta",
      image: "./images/pasta-broccoli-walnut-orecchiette.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 25,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Charred Broccoli, Toasted Walnut & Chilli-Garlic Orecchiette",
        excerpt:
          "Pugliese-inspired orecchiette cupped around tender-charred broccoli florets, toasted crushed walnuts, golden garlic, lemon zest, and pecorino.",
        description: [
          "In southern Italy's Puglia region, small ear-shaped orecchiette pasta is prized for catching crumbled green brassicas inside every cup.",
          "Adding toasted crushed walnuts provides plant omega-3s and earthy crunch alongside olive-oil-sautéed garlic, chilli, and bright lemon zest."
        ],
        highlights: ["Pugliese Tradition", "Omega-3 Walnuts", "Cruciferous Greens"],
        ingredients: [
          { name: "Durum wheat orecchiette pasta", qty: 180, unit: "g" },
          { name: "Fresh broccoli head, cut into small florets", qty: 280, unit: "g" },
          { name: "Walnut halves, roughly chopped", qty: 40, unit: "g" },
          { name: "Garlic cloves, thinly sliced", qty: 3, unit: "cloves" },
          { name: "Grated Pecorino Romano or Parmesan", qty: 25, unit: "g" },
          { name: "Unwaxed lemon zest & squeeze of juice", qty: 1, unit: "pc" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Red chilli flakes", qty: 0.25, unit: "tsp" }
        ],
        sections: [
          {
            title: "Trimming Florets & Toasting Walnuts",
            minutes: 8,
            steps: [
              {
                heading: "Cut small broccoli florets & slice garlic",
                minutes: 5,
                text: "Bring salted water to a boil. Cut broccoli into small thumb-sized florets (peel and dice tender stems too) and slice garlic."
              },
              {
                heading: "Toast walnuts in dry skillet",
                minutes: 3,
                text: "Toast chopped walnuts in a dry skillet for 3 minutes until fragrant; set aside."
              }
            ]
          },
          {
            title: "Boiling Pasta & Garlic-Broccoli Sauté",
            minutes: 13,
            steps: [
              {
                heading: "Boil orecchiette & broccoli together",
                minutes: 9,
                text: "Cook orecchiette for 7 minutes, add broccoli for the final 3 minutes, reserve pasta water, and drain."
              },
              {
                heading: "Sizzle garlic & crush half the broccoli",
                minutes: 4,
                text: "Warm olive oil in the wide skillet with sliced garlic and chilli for 1 minute, add drained broccoli and pasta, pressing some florets so they coat the orecchiette."
              }
            ]
          },
          {
            title: "Walnut & Lemon Finish",
            minutes: 4,
            steps: [
              {
                heading: "Toss with walnuts, zest & pecorino",
                minutes: 4,
                text: "Add a splash of pasta water, lemon zest, lemon juice, pecorino, and toasted walnuts; toss glossy and serve."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Pirított brokkolis, diós és fokhagymás-chilis orecchiette",
        excerpt:
          "Dél-olasz ihletésű „fülecsketésztába” simuló fokhagymás-chilis brokkoli pirított dióval, reszelt citromhéjjal és pecorinóval.",
        description: [
          "Az olaszországi Puglia vidékén a kis kagyló alakú orecchiette tésztát kifejezetten azért szeretik, mert minden szem magába zárja a krémesre tört brokkolit.",
          "A szárazon pirított dióbél értékes növényi omega-3 zsírsavakat és ropogós textúrát ad a fokhagymás, enyhén csípős, citromhéjas fogásnak."
        ],
        highlights: ["Dél-olasz klasszikus", "Omega-3 dióból", "Keresztesvirágú zöldek"],
        ingredients: [
          { name: "Orecchiette (vagy kagyló) durumtészta", qty: 180, unit: "g" },
          { name: "Friss brokkoli, apró rózsákra szedve", qty: 280, unit: "g" },
          { name: "Dióbél, durvára vágva", qty: 40, unit: "g" },
          { name: "Fokhagymagerezd, vékonyra szeletelve", qty: 3, unit: "gerezd" },
          { name: "Reszelt pecorino vagy parmezán", qty: 25, unit: "g" },
          { name: "Kezeletlen citrom héja és leve", qty: 1, unit: "db" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Chilipelyhek", qty: 0.25, unit: "tk" }
        ],
        sections: [
          {
            title: "Brokkoli aprítása és diópirítás",
            minutes: 8,
            steps: [
              {
                heading: "Apró rózsákra vágás",
                minutes: 5,
                text: "Forralj sós vizet. Szedd kis rózsákra a brokkolit, a zsenge szárát is kockázd fel, a fokhagymát szeleteld vékonyra."
              },
              {
                heading: "A dió száraz pirítása",
                minutes: 3,
                text: "Száraz serpenyőben pirítsd illatosra a diót 3 perc alatt, majd tedd félre."
              }
            ]
          },
          {
            title: "Együttes főzés és fokhagymás átforgatás",
            minutes: 13,
            steps: [
              {
                heading: "A tészta és a brokkoli főzése",
                minutes: 9,
                text: "Főzd a tésztát 7 percig, dobd mellé a brokkolit az utolsó 3 percre, merj ki főzővizet, majd szűrd le."
              },
              {
                heading: "Fokhagymás-chilis pirítás",
                minutes: 4,
                text: "Olívaolajon futtasd meg a fokhagymát és a chilit 1 percig, majd forgasd rá a brokkolit és a tésztát, néhány rózsát fakanállal szétnyomva."
              }
            ]
          },
          {
            title: "Diós-citromos tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Befejezés sajttal és pirított dióval",
                minutes: 4,
                text: "Adj hozzá kevés főzővizet, citromhéjat, pár csepp citromlevet, sajtot és a pirított diót, majd azonnal tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "creamy-butternut-sage-red-lentil-fusilli",
      category: "pasta",
      image: "./images/pasta-butternut-sage-fusilli.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 35,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Silky Roasted Squash & Crispy Sage Sauce over Red-Lentil Fusilli",
        excerpt:
          "High-protein red-lentil fusilli enveloped in velvety roasted butternut squash, garlic, nutmeg, and crispy olive-oil sage leaves.",
        description: [
          "Single-ingredient red-lentil fusilli packs over twice the protein and triple the fibre of white wheat pasta while cooking in just seven minutes.",
          "Blending roasted sweet squash with vegetable stock and roasted garlic produces a naturally creamy golden sauce that clings to every spiral without dairy cream."
        ],
        highlights: ["Gluten-Free Legume Pasta", "24g+ Plant Protein", "Velvety Dairy-Free Option"],
        ingredients: [
          { name: "Red-lentil (or whole-grain) fusilli", qty: 170, unit: "g" },
          { name: "Butternut squash, peeled & cubed 2 cm", qty: 320, unit: "g" },
          { name: "Fresh sage leaves", qty: 12, unit: "leaves" },
          { name: "Garlic cloves, unpeeled", qty: 2, unit: "cloves" },
          { name: "Low-sodium vegetable stock", qty: 160, unit: "ml" },
          { name: "Grated parmesan (or nutritional yeast)", qty: 20, unit: "g" },
          { name: "Toasted pumpkin seeds", qty: 1.5, unit: "tbsp" },
          { name: "Extra virgin olive oil & nutmeg", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Cubing Squash",
            minutes: 10,
            steps: [
              {
                heading: "Cube butternut squash",
                minutes: 10,
                text: "Preheat oven to 205 °C. Peel and cube the squash into 2 cm pieces and toss on a tray with unpeeled garlic and half the olive oil."
              }
            ]
          },
          {
            title: "Roasting Squash & Boiling Lentil Fusilli",
            minutes: 20,
            steps: [
              {
                heading: "Roast squash tender & boil fusilli",
                minutes: 20,
                text: "Roast squash for 20 minutes until soft. During the last 8 minutes, boil red-lentil fusilli in salted water for 6 to 7 minutes until al dente, then drain."
              }
            ]
          },
          {
            title: "Crisping Sage & Blending Sauce",
            minutes: 5,
            steps: [
              {
                heading: "Crisp sage leaves & blend golden sauce",
                minutes: 5,
                text: "Crisp sage leaves for 60 seconds in remaining olive oil. Blend roasted squash, squeezed garlic, warm stock, and nutmeg smooth, toss over fusilli, and top with crispy sage, parmesan, and pepitas."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Selymes sült sütőtökmártás zsályával, vöröslencse-fusillivel",
        excerpt:
          "Magas fehérjetartalmú vöröslencse-orsótészta tejszín nélkül is bársonyos sült sütőtökmártásban, ropogós zsályalevelekkel és tökmaggal.",
        description: [
          "Az egyetlen összetevőből álló vöröslencse-fusilli kétszer annyi fehérjét és háromszor annyi rostot ad, mint a fehér tészta, miközben hét perc alatt megfő.",
          "A sült sütőtököt sült fokhagymával és meleg alaplével turmixolva természetesen krémes, aranyló mártást kapunk, amely minden csavart bevon."
        ],
        highlights: ["Gluténmentes lencsetészta", "Magas növényi fehérje", "Tejszínmentes krém"],
        ingredients: [
          { name: "Vöröslencse- (vagy teljes kiőrlésű) fusilli", qty: 170, unit: "g" },
          { name: "Sütőtök, meghámozva és 2 cm-esre kockázva", qty: 320, unit: "g" },
          { name: "Friss zsályalevél", qty: 12, unit: "levél" },
          { name: "Fokhagymagerezd, héjában", qty: 2, unit: "gerezd" },
          { name: "Sószegény zöldségalaplé", qty: 160, unit: "ml" },
          { name: "Reszelt parmezán (vagy sörélesztőpehely)", qty: 20, unit: "g" },
          { name: "Pirított tökmag", qty: 1.5, unit: "ek" },
          { name: "Extra szűz olívaolaj és szerecsendió", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "A sütőtök felkockázása",
            minutes: 10,
            steps: [
              {
                heading: "Előkészítés tepsin",
                minutes: 10,
                text: "Melegítsd elő a sütőt 205 °C-ra. Kockázd fel a sütőtököt, és forgasd össze tepsin a héjas fokhagymával meg az olívaolaj felével."
              }
            ]
          },
          {
            title: "Sütés és tésztafőzés",
            minutes: 20,
            steps: [
              {
                heading: "A tök megsütése és a fusilli főzése",
                minutes: 20,
                text: "Süsd a tököt 20 percig puhára. Az utolsó 8 percben főzd a vöröslencse-tésztát sós vízben 6–7 percig al dentére, majd szűrd le."
              }
            ]
          },
          {
            title: "Ropogós zsálya és krémesítés",
            minutes: 5,
            steps: [
              {
                heading: "Turmixolás és tálalás",
                minutes: 5,
                text: "A maradék olívaolajon süsd ropogósra a zsályát 1 perc alatt. Turmixold simára a sült tököt a kinyomott fokhagymával, alaplével és szerecsendióval, forgasd össze a tésztával, és zsályával, tökmaggal tálald."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       NEW CATEGORY: AFTER WORKOUT (FIRST 4 OF 6 DISHES)
       ====================================================================== */
    {
      id: "post-workout-grilled-chicken-sweet-potato-avocado",
      category: "after-workout",
      image: "./images/workout-chicken-sweet-potato.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 30,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "High-Protein Grilled Chicken, Roasted Sweet Potato & Avocado Plate",
        excerpt:
          "42 g of lean poultry protein paired with glycogen-restoring roasted sweet potato wedges, potassium-rich avocado, and lime-dressed steamed broccoli.",
        description: [
          "Designed specifically for the post-training recovery window, this clean plate delivers over 42 grams of leucine-rich complete chicken protein alongside slow-and-steady complex carbohydrates from roasted sweet potato.",
          "Potassium and magnesium from ripe avocado and crisp steamed broccoli help replenish electrolytes naturally without synthetic shakes."
        ],
        highlights: ["42g Protein / Serving", "Glycogen Replenishment", "Electrolyte Rich"],
        ingredients: [
          { name: "Lean chicken breast fillets, butterflied", qty: 360, unit: "g" },
          { name: "Orange sweet potato, cut into slim wedges", qty: 320, unit: "g" },
          { name: "Broccoli florets", qty: 200, unit: "g" },
          { name: "Ripe Hass avocado, sliced", qty: 0.5, unit: "pc" },
          { name: "Fresh lime juice & coriander", qty: 1.5, unit: "tbsp" },
          { name: "Smoked paprika & garlic powder", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Flaky sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Slicing Slim Wedges & Seasoning Chicken",
            minutes: 8,
            steps: [
              {
                heading: "Cut quick-roasting slim sweet potato wedges",
                minutes: 5,
                text: "Preheat oven to 210 °C. Cut scrubbed sweet potato into slim 1.5 cm wedges and toss with half the olive oil and smoked paprika."
              },
              {
                heading: "Butterfly & season chicken breasts",
                minutes: 3,
                text: "Slice thick chicken breasts horizontally into even cutlets and season with garlic, salt, and pepper."
              }
            ]
          },
          {
            title: "Roasting Wedges & Grilling Cutlets",
            minutes: 18,
            steps: [
              {
                heading: "Roast sweet potato wedges",
                minutes: 18,
                text: "Roast sweet potato wedges at 210 °C for 18 minutes until golden. During the final 8 minutes, grill chicken cutlets 4 minutes per side and steam broccoli 4 minutes."
              }
            ]
          },
          {
            title: "Recovery Plate Assembly",
            minutes: 4,
            steps: [
              {
                heading: "Slice chicken & finish with lime and avocado",
                minutes: 4,
                text: "Slice rested chicken breast onto plates alongside sweet potato wedges, bright broccoli, and sliced avocado; squeeze fresh lime over everything."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Magas fehérjetartalmú grillezett csirkemell édesburgonyával és avokádóval",
        excerpt:
          "Adagonként 42 g sovány szárnyasfehérje glikogénpótló sült édesburgonya-gerezdekkel, káliumdús avokádóval és párolt brokkolival.",
        description: [
          "Kifejezetten az edzés utáni regenerációs ablakra hangolt tiszta tányér: a leucinban gazdag grillezett csirkemell az izomépítést segíti, míg a sült édesburgonya egyenletesen tölti vissza az elhasznált glikogénraktárakat.",
          "Az avokádó és a roppanósra gőzölt brokkoli természetes káliummal és magnéziummal támogatja az elektrolit-egyensúlyt."
        ],
        highlights: ["42 g fehérje / adag", "Glikogénpótlás", "Elektrolitokban gazdag"],
        ingredients: [
          { name: "Csirkemellfilé, pillangószeletre nyitva", qty: 360, unit: "g" },
          { name: "Édesburgonya, karcsú gerezdekre vágva", qty: 320, unit: "g" },
          { name: "Friss brokkolirózsák", qty: 200, unit: "g" },
          { name: "Érett avokádó, felszeletelve", qty: 0.5, unit: "db" },
          { name: "Friss lime-lé és koriander", qty: 1.5, unit: "ek" },
          { name: "Füstölt paprika és fokhagyma", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Tengeri só", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Szeletelés és fűszerezés",
            minutes: 8,
            steps: [
              {
                heading: "Karcsú édesburgonya-gerezdek",
                minutes: 5,
                text: "Melegítsd elő a sütőt 210 °C-ra. Vágd vékony gerezdekre az édesburgonyát, és forgasd össze az olívaolaj felével meg füstölt paprikával."
              },
              {
                heading: "A csirkemell előkészítése",
                minutes: 3,
                text: "Nyisd egyenletes szeletekre a csirkemellet, és fűszerezd sóval, borssal, fokhagymával."
              }
            ]
          },
          {
            title: "Sütés és grillezés",
            minutes: 18,
            steps: [
              {
                heading: "Sütés, grillezés és gőzölés",
                minutes: 18,
                text: "Süsd az édesburgonyát 18 percig; az utolsó 8 percben grillezd meg a csirkemellet oldalanként 4 perc alatt, a brokkolit pedig párold roppanósra."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Lime-os, avokádós befejezés",
                minutes: 4,
                text: "Szeleteld a pihentetett csirkemellet a sült édesburgonya, a brokkoli és az avokádó mellé, és facsard rá a friss lime levét."
              }
            ]
          }
        ]
      }
    },

    {
      id: "post-workout-cottage-cheese-berry-quinoa-bowl",
      category: "after-workout",
      image: "./images/workout-cottage-quinoa-berry.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 18,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "Whipped Cottage Cheese, Warm Cinnamon Quinoa, Blueberry & Almond Bowl",
        excerpt:
          "Fast-and-slow dairy protein from creamy cottage cheese paired with warm cinnamon-vanilla quinoa, antioxidant wild blueberries, and roasted almonds.",
        description: [
          "Ideal after morning runs or gym sessions, cottage cheese combines fast-absorbing whey with sustained-release casein protein, delivering steady muscle synthesis for hours.",
          "Paired with warm cinnamon quinoa and polyphenol-rich blueberries shown to reduce post-exercise oxidative soreness, it tastes comfortingly like healthy rice pudding."
        ],
        highlights: ["Whey + Casein Protein", "Antioxidant Berries", "Morning Recovery"],
        ingredients: [
          { name: "Creamy cottage cheese (light or 4%)", qty: 280, unit: "g" },
          { name: "White quinoa, rinsed", qty: 110, unit: "g" },
          { name: "Almond or cow's milk + water (50/50)", qty: 240, unit: "ml" },
          { name: "Fresh blueberries & raspberries", qty: 160, unit: "g" },
          { name: "Roasted almonds, chopped", qty: 30, unit: "g" },
          { name: "Ceylon cinnamon & vanilla pinch", qty: 0.75, unit: "tsp" },
          { name: "Raw honey or pure maple drizzle", qty: 2, unit: "tsp" },
          { name: "Chia or hemp seeds", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Rinsing Quinoa & Prepping Toppings",
            minutes: 5,
            steps: [
              {
                heading: "Rinse quinoa & chop almonds",
                minutes: 5,
                text: "Rinse the quinoa thoroughly under cold water, wash the fresh berries, and roughly chop the roasted almonds."
              }
            ]
          },
          {
            title: "Cinnamon Milk Quinoa Simmer",
            minutes: 11,
            steps: [
              {
                heading: "Simmer quinoa with cinnamon & vanilla",
                minutes: 11,
                text: "Simmer quinoa in the milk-water blend with Ceylon cinnamon and vanilla covered on low heat for 11 minutes until creamy and absorbed."
              }
            ]
          },
          {
            title: "Protein Bowl Assembly",
            minutes: 2,
            steps: [
              {
                heading: "Layer warm quinoa, cottage cheese & berries",
                minutes: 2,
                text: "Spoon warm cinnamon quinoa into half of each bowl, add generous cottage cheese alongside, crown with blueberries, almonds, seeds, and a light thread of honey."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Krémes cottage cheese, fahéjas meleg quinoa, áfonya és mandula tál",
        excerpt:
          "Gyors és lassú felszívódású tejfehérjében gazdag cottage cheese meleg fahéjas quinoával, antioxidáns kék áfonyával és pirított mandulával.",
        description: [
          "Reggeli futás vagy súlyzós edzés után ideális választás: a cottage cheese egyszerre biztosít gyorsan hasznosuló savófehérjét és hosszan tápláló kazeint.",
          "A fahéjas tejben puhára főtt meleg quinoa és az izomregenerációt támogató polifenolokban gazdag friss áfonya könnyed, tejberizs-hangulatú tálat alkot."
        ],
        highlights: ["Savó- és kazeinfehérje", "Antioxidáns bogyósok", "Reggeli regeneráció"],
        ingredients: [
          { name: "Krémes cottage cheese", qty: 280, unit: "g" },
          { name: "Fehér quinoa, átöblítve", qty: 110, unit: "g" },
          { name: "Tej vagy mandulaital és víz fele-fele arányban", qty: 240, unit: "ml" },
          { name: "Friss kék áfonya és málna", qty: 160, unit: "g" },
          { name: "Pirított mandula, durvára vágva", qty: 30, unit: "g" },
          { name: "Ceyloni fahéj és csipet vanília", qty: 0.75, unit: "tk" },
          { name: "Termelői méz", qty: 2, unit: "tk" },
          { name: "Chia- vagy kendermag", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Előkészítés",
            minutes: 5,
            steps: [
              {
                heading: "Quinoa mosása és mandula aprítása",
                minutes: 5,
                text: "Öblítsd át a quinoát, mosd meg az áfonyát, és vágd durvára a pirított mandulát."
              }
            ]
          },
          {
            title: "Fahéjas quinoa főzése",
            minutes: 11,
            steps: [
              {
                heading: "Kíméletes párolás fahéjjal",
                minutes: 11,
                text: "Párold a quinoát a tejes vízben a fahéjjal és vaníliával lefedve, kis lángon 11 percig krémesen puhára."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 2,
            steps: [
              {
                heading: "Rétegezés bogyós gyümölcsökkel",
                minutes: 2,
                text: "Kanalazd tálba a meleg fahéjas quinoát, halmozd mellé a cottage cheese-t, szórd meg áfonyával, mandulával és magvakkal, végül csorgass rá kevés mézet."
              }
            ]
          }
        ]
      }
    },

    {
      id: "post-workout-seared-tuna-jasmine-rice-edamame",
      category: "after-workout",
      image: "./images/workout-tuna-jasmine-edamame.jpg",
      complexity: 3,
      price: 3,
      totalMinutes: 22,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Seared Yellowfin Tuna Tataki with Jasmine Rice, Edamame & Ginger",
        excerpt:
          "60-second sesame-seared ruby yellowfin tuna steak sliced over rapid-glycogen jasmine rice, shelled edamame, pickled ginger, and lime.",
        description: [
          "Fresh yellowfin tuna steak is one of nature's purest protein sources — nearly 30% lean protein by weight with abundant B12 and selenium. A 60-second crusting sear leaves the centre cool, silky, and tender.",
          "Paired with fragrant white or light jasmine rice for rapid post-workout muscle glycogen uptake and emerald edamame beans, recovery feels restaurant-worthy."
        ],
        highlights: ["45g Ultra-Lean Protein", "Fast Glycogen Rice", "22-Minute Meal"],
        ingredients: [
          { name: "Sushi-grade or fresh yellowfin tuna steaks", qty: 300, unit: "g" },
          { name: "Cooked warm jasmine rice", qty: 280, unit: "g" },
          { name: "Shelled green edamame beans", qty: 130, unit: "g" },
          { name: "Toasted sesame seeds", qty: 1.5, unit: "tbsp" },
          { name: "Reduced-sodium tamari & lime juice", qty: 2, unit: "tbsp" },
          { name: "Fresh grated ginger & spring onion", qty: 1.5, unit: "tbsp" },
          { name: "Cucumber slices", qty: 100, unit: "g" },
          { name: "Avocado oil", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Sesame Rim & Dressing",
            minutes: 8,
            steps: [
              {
                heading: "Whisk ginger-lime ponzu & crust tuna edges",
                minutes: 8,
                text: "Whisk tamari, lime juice, and grated ginger. Pat tuna steaks dry and press their edges into toasted sesame seeds."
              }
            ]
          },
          {
            title: "60-Second High-Heat Tataki Sear",
            minutes: 9,
            steps: [
              {
                heading: "Blanch edamame & warm rice",
                minutes: 5,
                text: "Boil shelled edamame for 3 minutes, drain, and warm the jasmine rice."
              },
              {
                heading: "Flash-sear tuna 60 seconds per face",
                minutes: 4,
                text: "Heat avocado oil in a cast-iron skillet until smoking and sear tuna steaks for 60 seconds per side so edges turn golden while the centre stays ruby."
              }
            ]
          },
          {
            title: "Slicing & Plating",
            minutes: 5,
            steps: [
              {
                heading: "Slice cleanly & drizzle ginger ponzu",
                minutes: 5,
                text: "Slice tuna steaks thinly with a sharp knife, fan over warm jasmine rice beside edamame and cucumber, scatter spring onions, and spoon ginger-lime dressing over."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Kérgesített tonhalsteak jázminrizzsel, edamame babbal és gyömbérrel",
        excerpt:
          "Szezámmagos kéregben oldalanként egy percig sütött szaftos tonhalsteak illatos jázminrizsen, zöld edamame babbal és gyömbéres-lime-os öntettel.",
        description: [
          "A friss tonhalsteak a természet egyik legtisztább fehérjeforrása: kiemelkedő fehérje-, B12-vitamin- és szeléntartalommal bír. A gyors, magas hőfokú kérgesítéstől a belseje vajpuha és rubinszínű marad.",
          "A gyors glikogénpótlást segítő jázminrizzsel és edamame babbal huszonkét perc alatt kész a prémium edzés utáni főétel."
        ],
        highlights: ["45 g tiszta fehérje", "Gyors glikogénpótlás", "22 perc alatt kész"],
        ingredients: [
          { name: "Friss tonhalsteak", qty: 300, unit: "g" },
          { name: "Főtt, meleg jázminrizs", qty: 280, unit: "g" },
          { name: "Pucolt edamame szójabab", qty: 130, unit: "g" },
          { name: "Pirított szezámmag", qty: 1.5, unit: "ek" },
          { name: "Csökkentett sótartalmú szójaszósz és lime-lé", qty: 2, unit: "ek" },
          { name: "Friss reszelt gyömbér és újhagyma", qty: 1.5, unit: "ek" },
          { name: "Kígyóuborka-karikák", qty: 100, unit: "g" },
          { name: "Avokádó- vagy olívaolaj", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Szezámkéreg és gyömbéres öntet",
            minutes: 8,
            steps: [
              {
                heading: "Öntet és szezámbunda",
                minutes: 8,
                text: "Keverd össze a szójaszószt, a lime-levet és a reszelt gyömbért. Töröld szárazra a tonhalsteakeket, és forgasd az oldalukat szezámmagba."
              }
            ]
          },
          {
            title: "Villámsütés",
            minutes: 9,
            steps: [
              {
                heading: "Edamame főzése és rizs melegítése",
                minutes: 5,
                text: "Főzd az edamame babot 3 percig, szűrd le, és melegítsd át a jázminrizst."
              },
              {
                heading: "60 másodperces tataki kérgesítés",
                minutes: 4,
                text: "Füstölésig hevített serpenyőben süsd a tonhalat oldalanként 60 másodpercig, hogy kívül pirult, belül rózsaszín maradjon."
              }
            ]
          },
          {
            title: "Szeletelés és tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Felszeletelés jázminrizsre",
                minutes: 5,
                text: "Éles késsel szeleteld vékonyra a tonhalat, fektesd a jázminrizsre az edamame és uborka mellé, és locsold meg a gyömbéres-lime-os szósszal."
              }
            ]
          }
        ]
      }
    },

    {
      id: "post-workout-turkey-egg-spinach-sourdough-skillet",
      category: "after-workout",
      image: "./images/workout-turkey-egg-skillet.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 16,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "Lean Turkey, Free-Range Egg & Baby Spinach Skillet with Sourdough",
        excerpt:
          "Savoury 16-minute recovery scramble combining lean minced turkey breast, whole eggs, wilted spinach, cherry tomatoes, and toasted whole-grain sourdough.",
        description: [
          "When hunger hits hard right after training, this one-skillet scramble gets 38 grams of bioavailable amino acids on the table in sixteen minutes.",
          "Fermented whole-grain sourdough toast offers gentle digestibility and steady carbohydrate replenishment alongside iron-rich wilted spinach."
        ],
        highlights: ["16-Minute Recovery", "38g Complete Protein", "Fermented Sourdough"],
        ingredients: [
          { name: "Extra-lean minced turkey breast", qty: 200, unit: "g" },
          { name: "Free-range whole eggs", qty: 4, unit: "pcs" },
          { name: "Fresh baby spinach", qty: 100, unit: "g" },
          { name: "Cherry tomatoes, halved", qty: 120, unit: "g" },
          { name: "Whole-grain sourdough bread, toasted", qty: 4, unit: "slices" },
          { name: "Fresh chives & oregano", qty: 1.5, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Sea salt & cracked black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Quick Prep",
            minutes: 5,
            steps: [
              {
                heading: "Halve tomatoes & beat eggs",
                minutes: 5,
                text: "Halve cherry tomatoes, chop chives, and beat the eggs lightly with a pinch of sea salt and pepper."
              }
            ]
          },
          {
            title: "Browning Turkey & Soft Scramble",
            minutes: 9,
            steps: [
              {
                heading: "Brown lean turkey mince with oregano",
                minutes: 6,
                text: "Sauté minced turkey in olive oil over medium-high heat for 5 to 6 minutes until golden, then toss in tomatoes and spinach for 1 minute."
              },
              {
                heading: "Fold in soft scrambled eggs",
                minutes: 3,
                text: "Lower heat, pour in beaten eggs, and fold gently with a spatula for 2 minutes until softly set while toasting the sourdough."
              }
            ]
          },
          {
            title: "Plating",
            minutes: 2,
            steps: [
              {
                heading: "Serve with crisp sourdough",
                minutes: 2,
                text: "Pile the warm turkey-spinach scramble beside toasted whole-grain sourdough and scatter fresh chives."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sovány pulykás-tojásos-spenótos serpenyős reggeli kovászos kenyérrel",
        excerpt:
          "16 perc alatt elkészülő, magas fehérjetartalmú serpenyős fogás darált pulykamellből, szabadtartású tojásból és bébispenótból, kovászos pirítóssal.",
        description: [
          "Amikor edzés után gyors és tartalmas meleg ételre vágysz, ez az egyserpenyős fogás tizenhat perc alatt 38 gramm kiválóan hasznosuló fehérjét ad.",
          "A természetes kovásszal készült teljes kiőrlésű pirítós könnyen emészthető szénhidrátot biztosít a vasban gazdag spenót mellé."
        ],
        highlights: ["16 perc alatt kész", "38 g teljes értékű fehérje", "Kovászos kenyérrel"],
        ingredients: [
          { name: "Extra sovány darált pulykamell", qty: 200, unit: "g" },
          { name: "Szabadtartású tojás", qty: 4, unit: "db" },
          { name: "Friss bébispenót", qty: 100, unit: "g" },
          { name: "Koktélparadicsom, félbevágva", qty: 120, unit: "g" },
          { name: "Teljes kiőrlésű kovászos kenyér, pirítva", qty: 4, unit: "szelet" },
          { name: "Friss snidling és oregánó", qty: 1.5, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Tengeri só és fekete bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Gyors előkészítés",
            minutes: 5,
            steps: [
              {
                heading: "Paradicsom felezése és tojások felverése",
                minutes: 5,
                text: "Vágd félbe a koktélparadicsomot, aprítsd a snidlinget, és verd fel enyhén a tojásokat sóval, borssal."
              }
            ]
          },
          {
            title: "Pulyka pirítása és lágy rántotta",
            minutes: 9,
            steps: [
              {
                heading: "A darált pulyka lepirítása",
                minutes: 6,
                text: "Olívaolajon, oregánóval pirítsd át a darált pulykamellet 5–6 perc alatt, majd forgasd hozzá a paradicsomot és a spenótot 1 percre."
              },
              {
                heading: "A tojások lágy hozzásütése",
                minutes: 3,
                text: "Kis lángon öntsd rá a tojást, és spatulával finoman forgatva 2 perc alatt süsd krémesre, közben pirítsd meg a kenyeret."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 2,
            steps: [
              {
                heading: "Tálalás kovászos pirítóssal",
                minutes: 2,
                text: "Tálald a szaftos pulykás-spenótos tojást a ropogós kovászos pirítóssal és friss snidlinggel."
              }
            ]
          }
        ]
      }
    }
  ];

  window.LEVIS_KITCHEN_DATA.recipes = window.LEVIS_KITCHEN_DATA.recipes.concat(extra);
})();
