/* ==========================================================================
   Levi's kitchen — Part 4 Recipe Collection (18 Bilingual Recipes)
   - +2 After Workout (completing 6 After Workout dishes)
   - +10 Everyday Dishes (including Spaghetti, Mushroom Stew, Pesto Pasta)
   - +6 Healthy Home-Made Desserts
   ========================================================================== */

(function () {
  "use strict";
  var extra = [
    /* ======================================================================
       AFTER WORKOUT (REMAINING 2 OF 6 DISHES)
       ====================================================================== */
    {
      id: "post-workout-beef-black-bean-rice-bowl",
      category: "after-workout",
      image: "./images/workout-beef-black-bean-bowl.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 28,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Lean Sirloin Mince, Black Bean, Brown Rice & Pico de Gallo Bowl",
        excerpt:
          "Iron-and-creatine-rich lean minced beef paired with cumin black beans, brown rice, fresh tomato-lime pico de gallo, and Greek yoghurt.",
        description: [
          "Heavy resistance sessions deplete iron, zinc, natural creatine, and muscle glycogen simultaneously. Pairing 95% lean beef mince with fibre-rich black beans and brown rice restores energy steadily without post-meal sluggishness.",
          "Topped with crisp diced tomato-lime pico de gallo and a cool spoonful of Greek yoghurt in place of sour cream, every macro earns its place."
        ],
        highlights: ["44g Protein + Iron", "Natural Creatine", "Balanced Glycogen"],
        ingredients: [
          { name: "Extra-lean minced beef (95% lean)", qty: 260, unit: "g" },
          { name: "Cooked warm brown rice", qty: 260, unit: "g" },
          { name: "Cooked black beans, rinsed", qty: 160, unit: "g" },
          { name: "Ripe tomatoes, finely diced", qty: 160, unit: "g" },
          { name: "Red onion & fresh coriander, chopped", qty: 3, unit: "tbsp" },
          { name: "Fresh lime juice", qty: 1.5, unit: "tbsp" },
          { name: "Thick Greek yoghurt", qty: 60, unit: "g" },
          { name: "Ground cumin, oregano & smoked paprika", qty: 1.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Fresh Pico de Gallo",
            minutes: 8,
            steps: [
              {
                heading: "Dice tomatoes, red onion & coriander",
                minutes: 8,
                text: "Toss finely diced tomatoes, minced red onion, fresh coriander, lime juice, and a pinch of sea salt in a bowl."
              }
            ]
          },
          {
            title: "Browning Spiced Lean Beef & Beans",
            minutes: 15,
            steps: [
              {
                heading: "Brown lean beef with cumin & paprika",
                minutes: 10,
                text: "Brown the extra-lean beef mince in a dry non-stick skillet over medium-high heat for 8 minutes, breaking into fine crumbles, then stir in cumin, oregano, and smoked paprika for 2 minutes."
              },
              {
                heading: "Warm black beans & brown rice",
                minutes: 5,
                text: "Stir the rinsed black beans with 2 tablespoons water into a corner of the pan for 5 minutes while warming the brown rice."
              }
            ]
          },
          {
            title: "Recovery Bowl Assembly",
            minutes: 5,
            steps: [
              {
                heading: "Compose bowl with Greek yoghurt",
                minutes: 5,
                text: "Base bowls with warm brown rice, arrange spiced lean beef, black beans, and fresh pico de gallo on top, and finish with a spoonful of cool Greek yoghurt."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sovány marhahúsos, feketebabos és barna rizses regeneráló tál",
        excerpt:
          "Vasban és természetes kreatinban gazdag extra sovány darált marhahús fűszeres feketebabbal, barna rizzsel, friss paradicsomsalsával és görögjoghurttal.",
        description: [
          "Intenzív súlyzós edzés után a szervezetnek egyszerre van szüksége vasra, cinkre, természetes kreatinra és összetett szénhidrátokra. Az extra sovány marhahús, a feketebab és a barna rizs hármasa tartós energiát ad elnehezülés nélkül.",
          "Tejföl helyett hűs görögjoghurttal és friss lime-os paradicsomsalsával tálalva tiszta, kiegyensúlyozott főétel."
        ],
        highlights: ["44 g fehérje + vas", "Természetes kreatinforrás", "Egyenletes energia"],
        ingredients: [
          { name: "Extra sovány darált marhahús (max. 5% zsír)", qty: 260, unit: "g" },
          { name: "Főtt, meleg barna rizs", qty: 260, unit: "g" },
          { name: "Főtt feketebab, átöblítve", qty: 160, unit: "g" },
          { name: "Érett paradicsom, apróra kockázva", qty: 160, unit: "g" },
          { name: "Lilahagyma és friss koriander, aprítva", qty: 3, unit: "ek" },
          { name: "Friss lime-lé", qty: 1.5, unit: "ek" },
          { name: "Sűrű görögjoghurt", qty: 60, unit: "g" },
          { name: "Őrölt római kömény, oregánó és füstölt paprika", qty: 1.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Friss pico de gallo salsa",
            minutes: 8,
            steps: [
              {
                heading: "Paradicsom és hagyma aprítása",
                minutes: 8,
                text: "Keverd össze az apróra kockázott paradicsomot, a finomra vágott lilahagymát, a koriandert, a lime-levet és egy csipet sót."
              }
            ]
          },
          {
            title: "A marhahús és a bab átpirítása",
            minutes: 15,
            steps: [
              {
                heading: "A sovány marhahús fűszeres pirítása",
                minutes: 10,
                text: "Tapadásmentes serpenyőben pirítsd morzsásra a darált marhahúst 8 perc alatt, majd forgasd hozzá a római köményt, oregánót és füstölt paprikát 2 percre."
              },
              {
                heading: "A feketebab és a rizs melegítése",
                minutes: 5,
                text: "Melegítsd át a feketebabot 2 evőkanál vízzel 5 perc alatt, közben forrósítsd át a barna rizst."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Összeállítás görögjoghurttal",
                minutes: 5,
                text: "Halmozd tálba a barna rizst, rendezd rá a fűszeres marhahúst, a feketebabot és a friss paradicsomsalsát, a tetejére pedig kanalazz görögjoghurtot."
              }
            ]
          }
        ]
      }
    },

    {
      id: "post-workout-salmon-crushed-potato-greens",
      category: "after-workout",
      image: "./images/workout-salmon-potato-greens.jpg",
      complexity: 2,
      price: 3,
      totalMinutes: 32,
      prepMinutes: 7,
      defaultServings: 2,
      en: {
        title: "Oven-Roasted Salmon, Crushed Baby Potatoes & Steamed Tender Greens",
        excerpt:
          "Omega-3-rich roasted salmon fillets served alongside olive-oil-crushed baby potatoes, steamed green beans, spinach, and lemon-mustard dressing.",
        description: [
          "Boiled baby potatoes contain more potassium per gram than bananas and replenish muscle glycogen cleanly, while omega-3 EPA and DHA fatty acids in salmon temper exercise-induced joint and muscle inflammation.",
          "Lightly crushing the tender potatoes with extra virgin olive oil, fresh dill, and lemon mustard creates crisp-edged comfort with minimal effort."
        ],
        highlights: ["Omega-3 Recovery", "High Potassium Potatoes", "38g Complete Protein"],
        ingredients: [
          { name: "Salmon fillets (approx. 160 g each)", qty: 2, unit: "pcs" },
          { name: "Baby potatoes, scrubbed", qty: 340, unit: "g" },
          { name: "Fine green beans, trimmed", qty: 180, unit: "g" },
          { name: "Baby spinach leaves", qty: 60, unit: "g" },
          { name: "Dijon mustard", qty: 1, unit: "tsp" },
          { name: "Fresh lemon juice & zest", qty: 1.5, unit: "tbsp" },
          { name: "Fresh dill, chopped", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Boiling Baby Potatoes",
            minutes: 16,
            steps: [
              {
                heading: "Simmer baby potatoes tender",
                minutes: 16,
                text: "Preheat oven to 200 °C. Boil scrubbed baby potatoes in salted water for 14 to 16 minutes until fork-tender, then drain."
              }
            ]
          },
          {
            title: "Roasting Salmon & Crushed Potatoes",
            minutes: 12,
            steps: [
              {
                heading: "Crush potatoes & bake alongside salmon",
                minutes: 12,
                text: "Lightly flatten potatoes on a tray with the back of a spoon, place seasoned salmon fillets beside them, drizzle half the olive oil, and roast at 200 °C for 12 minutes while steaming green beans for 4 minutes."
              }
            ]
          },
          {
            title: "Lemon-Dill Dressing",
            minutes: 4,
            steps: [
              {
                heading: "Whisk lemon-mustard dressing & plate",
                minutes: 4,
                text: "Whisk remaining olive oil, lemon juice, Dijon mustard, and dill; toss warm green beans with spinach and plate beside the flaky salmon and crushed potatoes."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sütőben sült lazac roppantott újburgonyával és párolt zöldekkel",
        excerpt:
          "Omega-3-ban gazdag sült lazacfilé olívaolajjal megroppantott parázsburgonyával, roppanós zöldbabbal és citromos-kapros öntettel.",
        description: [
          "A héjában főtt újburgonya grammonként több káliumot tartalmaz, mint a banán, miközben tisztán tölti vissza az izomglikogént; a lazac omega-3 zsírsavai pedig csökkentik az edzés utáni mikrosérülések gyulladását.",
          "A kanál hátával finoman megroppantott burgonya a lazac mellett sül aranybarnára egyetlen tepsin."
        ],
        highlights: ["Omega-3 regeneráció", "Káliumdús burgonya", "38 g fehérje"],
        ingredients: [
          { name: "Lazacfilé (kb. 160 g / db)", qty: 2, unit: "db" },
          { name: "Apró újburgonya, megmosva", qty: 340, unit: "g" },
          { name: "Zsenge zöldbab", qty: 180, unit: "g" },
          { name: "Friss bébispenót", qty: 60, unit: "g" },
          { name: "Dijoni mustár", qty: 1, unit: "tk" },
          { name: "Friss citromlé és citromhéj", qty: 1.5, unit: "ek" },
          { name: "Friss kapor, aprítva", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "Az újburgonya előfőzése",
            minutes: 16,
            steps: [
              {
                heading: "Puhára főzés héjában",
                minutes: 16,
                text: "Melegítsd elő a sütőt 200 °C-ra. Főzd puhára a megmosott apró burgonyát sós vízben 14–16 perc alatt, majd szűrd le."
              }
            ]
          },
          {
            title: "Sütés a lazaccal és zöldbab párolása",
            minutes: 12,
            steps: [
              {
                heading: "Egytepsis sütés 12 perc alatt",
                minutes: 12,
                text: "Roppantsd meg finoman a burgonyákat tepsin, fektesd mellé a lazacfiléket kevés olívaolajjal, és süsd 200 °C-on 12 percig, közben gőzöld roppanósra a zöldbabot."
              }
            ]
          },
          {
            title: "Citromos-kapros tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Öntet és tálalás",
                minutes: 4,
                text: "Keverd össze a maradék olívaolajat a citromlével, mustárral és kaporral, forgasd össze a meleg zöldbabot a spenóttal, és tálald a lazac mellé."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       NEW CATEGORY: EVERYDAY DISHES (10 REGULAR-DAY HOME CLASSICS)
       ====================================================================== */
    {
      id: "everyday-san-marzano-tomato-basil-spaghetti",
      category: "everyday",
      image: "./images/everyday-tomato-basil-spaghetti.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 25,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "Classic Homemade San Marzano Tomato, Garlic & Fresh Basil Spaghetti",
        excerpt:
          "Al dente bronze-die durum spaghetti tossed in a bright 15-minute home-simmered San Marzano tomato, golden garlic, and sweet basil sauce.",
        description: [
          "The truest measure of an everyday home kitchen is a clean, honest bowl of spaghetti al pomodoro. Simmering whole plum tomatoes with thinly sliced garlic, basil stems, and fruity extra virgin olive oil for just fifteen minutes keeps the tomato flavour vibrant rather than heavy — with zero added sugar.",
          "Finishing the al dente spaghetti directly inside the skillet with a splash of starchy cooking water binds sauce to strand into glossy perfection."
        ],
        highlights: ["Weekday Staple", "Zero Added Sugar", "25-Minute Classic"],
        ingredients: [
          { name: "Whole-grain or bronze-die durum spaghetti", qty: 190, unit: "g" },
          { name: "Whole peeled San Marzano plum tomatoes", qty: 400, unit: "g" },
          { name: "Garlic cloves, thinly sliced", qty: 3, unit: "cloves" },
          { name: "Fresh sweet basil (leaves + tender stems)", qty: 25, unit: "g" },
          { name: "Extra virgin olive oil", qty: 2, unit: "tbsp" },
          { name: "Aged Parmigiano-Reggiano, finely grated", qty: 25, unit: "g" },
          { name: "Sea salt & freshly cracked black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Garlic & Tomato Prep",
            minutes: 5,
            steps: [
              {
                heading: "Slice garlic & hand-crush plum tomatoes",
                minutes: 5,
                text: "Bring a tall pot of salted water to a boil. Thinly slice the garlic cloves and crush the whole peeled plum tomatoes gently in a bowl."
              }
            ]
          },
          {
            title: "Simmering Pomodoro & Boiling Spaghetti",
            minutes: 16,
            steps: [
              {
                heading: "Infuse olive oil with garlic & basil stems",
                minutes: 3,
                text: "Warm 1.5 tablespoons olive oil in a wide skillet over medium-low heat with sliced garlic and a whole basil sprig for 2 to 3 minutes until fragrant and pale gold."
              },
              {
                heading: "Simmer sauce & boil spaghetti al dente",
                minutes: 13,
                text: "Pour in the crushed tomatoes with sea salt and simmer briskly uncovered for 12 to 13 minutes while boiling the spaghetti 1 minute shy of al dente."
              }
            ]
          },
          {
            title: "Skillet Glossing & Fresh Basil",
            minutes: 4,
            steps: [
              {
                heading: "Toss with pasta water & raw olive oil",
                minutes: 4,
                text: "Discard the cooked basil sprig, transfer hot spaghetti straight into the tomato skillet with 50 ml pasta water, toss vigorously for 90 seconds, and finish off heat with torn basil, remaining olive oil, and parmesan."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Klasszikus házi paradicsomos-fokhagymás spagetti friss bazsalikommal",
        excerpt:
          "Haraphatóra főtt spagetti tizenöt perc alatt sűrűre főzött, tiszta San Marzano paradicsommártásban, aranyló fokhagymával és friss bazsalikommal.",
        description: [
          "A hétköznapi házi konyha egyik legőszintébb alapétele az igazi olasz spaghetti al pomodoro. A hámozott egész paradicsomot vékonyra szeletelt fokhagymával, bazsalikomszárral és gyümölcsös olívaolajjal mindössze negyedórát főzzük, így hozzáadott cukor nélkül is üde és természetesen édes marad.",
          "A tésztát az utolsó másfél percben közvetlenül a mártásban forgatjuk össze egy kevés főzővízzel, hogy selymesen bevonjon minden szálat."
        ],
        highlights: ["Hétköznapi alapétel", "Cukormentes házi szósz", "25 perc alatt kész"],
        ingredients: [
          { name: "Teljes kiőrlésű vagy bronzformás durum spagetti", qty: 190, unit: "g" },
          { name: "Hámozott egész San Marzano paradicsom", qty: 400, unit: "g" },
          { name: "Fokhagymagerezd, vékonyra szeletelve", qty: 3, unit: "gerezd" },
          { name: "Friss bazsalikom (levelek és zsenge szár)", qty: 25, unit: "g" },
          { name: "Extra szűz olívaolaj", qty: 2, unit: "ek" },
          { name: "Frissen reszelt parmezán", qty: 25, unit: "g" },
          { name: "Tengeri só és frissen őrölt bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Fokhagyma és paradicsom előkészítése",
            minutes: 5,
            steps: [
              {
                heading: "Szeletelés és a paradicsom összetörése",
                minutes: 5,
                text: "Forralj bő, sós vizet. Szeleteld vékonyra a fokhagymát, a hámozott paradicsomot pedig tálban törd rusztikusra."
              }
            ]
          },
          {
            title: "A szósz főzése és a spagetti kifőzése",
            minutes: 16,
            steps: [
              {
                heading: "Fokhagymás-bazsalikomos olaj",
                minutes: 3,
                text: "Melegíts 1,5 evőkanál olívaolajat széles serpenyőben mérsékelt lángon a fokhagymával és egy egész bazsalikomággal 2–3 percig, amíg illatos lesz."
              },
              {
                heading: "A mártás sűrítése és tésztafőzés",
                minutes: 13,
                text: "Öntsd rá a paradicsomot, sózd meg, és fedő nélkül gyöngyöztesd 12–13 percig, közben főzd a spagettit al denténél 1 perccel rövidebb ideig."
              }
            ]
          },
          {
            title: "Krémes összeforgatás bazsalikommal",
            minutes: 4,
            steps: [
              {
                heading: "Befejezés a serpenyőben",
                minutes: 4,
                text: "Vedd ki a főtt bazsalikomágat, emeld át a spagettit a mártásba 50 ml főzővízzel, forgasd össze 90 másodpercig, végül a tűzről levéve tépkedj rá friss bazsalikomot, olívaolajat és parmezánt."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-hungarian-paprika-mushroom-stew",
      category: "everyday",
      image: "./images/everyday-hungarian-mushroom-stew.jpg",
      complexity: 3,
      price: 1,
      totalMinutes: 38,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Hungarian Paprika Forest Mushroom Stew with Whole-Grain Nokedli",
        excerpt:
          "Rich home-style Hungarian gombapörkölt simmered with brown mushrooms, sweet noble paprika, peppers, and light Greek yoghurt beside whole-grain dumplings.",
        description: [
          "A beloved Hungarian weekday comfort dish, gombapörkölt builds deep savoury body from slowly sweated onions, diced tomato, green pepper, and vibrant noble sweet paprika.",
          "Quartering firm brown cremini and oyster mushrooms keeps them meaty, while swirling in thick Greek yoghurt off the heat instead of heavy sour cream creates a velvety paprikash sauce over quick whole-spelt nokedli dumplings."
        ],
        highlights: ["Hungarian Home Classic", "Whole-Spelt Nokedli", "Light Yoghurt Swirl"],
        ingredients: [
          { name: "Brown cremini & oyster mushrooms, quartered", qty: 420, unit: "g" },
          { name: "Yellow onion, very finely diced", qty: 1, unit: "pc" },
          { name: "Ripe tomato & wax pepper, finely diced", qty: 120, unit: "g" },
          { name: "Hungarian sweet noble paprika", qty: 2, unit: "tsp" },
          { name: "Thick Greek yoghurt (tempered)", qty: 75, unit: "g" },
          { name: "Whole-spelt flour (for nokedli)", qty: 130, unit: "g" },
          { name: "Free-range egg + 70 ml water (for nokedli)", qty: 1, unit: "pc" },
          { name: "Fresh flat-leaf parsley, chopped", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Prepping Mushrooms & Onion Base",
            minutes: 10,
            steps: [
              {
                heading: "Quarter mushrooms & finely dice onion",
                minutes: 10,
                text: "Wipe mushrooms clean and cut into chunky quarters so they stay juicy. Dice onion, tomato, and pepper very finely."
              }
            ]
          },
          {
            title: "Building the Paprika Stew Base",
            minutes: 18,
            steps: [
              {
                heading: "Sweat onion & bloom sweet paprika off heat",
                minutes: 8,
                text: "Soften diced onion and pepper in olive oil over medium-low heat for 7 minutes until translucent. Pull off heat, stir in sweet paprika so it dissolves brightly without burning, then add diced tomato."
              },
              {
                heading: "Simmer mushrooms in their own juices",
                minutes: 10,
                text: "Tumble in the mushrooms and sea salt; simmer covered on medium heat for 10 minutes as mushrooms release savoury liquor into a rich ruby sauce."
              }
            ]
          },
          {
            title: "Whole-Spelt Nokedli & Yoghurt Finish",
            minutes: 10,
            steps: [
              {
                heading: "Drop quick whole-spelt nokedli",
                minutes: 6,
                text: "Beat spelt flour, egg, water, and a pinch of salt into a soft batter; scrape small dumplings through a nokedli grater (or teaspoon) into boiling salted water for 2 minutes until they float, then drain."
              },
              {
                heading: "Temper Greek yoghurt & garnish with parsley",
                minutes: 4,
                text: "Stir a spoonful of hot paprika sauce into the Greek yoghurt, fold smoothly back into the mushroom stew off heat, scatter fresh parsley, and serve over warm nokedli."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Házi paprikás gombapörkölt teljes kiőrlésű tönkölygaluskával",
        excerpt:
          "Sűrű szaftú, valódi magyar édesnemes paprikával főzött barna csiperkés-laskagombás paprikás, könnyű görögjoghurttal és házi tönkölygaluskával.",
        description: [
          "A magyar hétköznapi konyha egyik legkedvesebb húsmentes klasszikusa: a lassan üvegesre párolt vöröshagymából, paradicsomból, paprikából és édesnemes fűszerpaprikából telt, selymes pörköltalap születik.",
          "A negyedekre vágott barna csiperke és laskagomba húsos, szaftos marad, zsíros tejföl helyett pedig hőkiegyenlített görögjoghurttal és gyors teljes kiőrlésű tönkölygaluskával tálaljuk."
        ],
        highlights: ["Magyar házi klasszikus", "Teljes kiőrlésű galuska", "Könnyű joghurtos szaft"],
        ingredients: [
          { name: "Barna csiperke és laskagomba, negyedelve", qty: 420, unit: "g" },
          { name: "Vöröshagyma, egészen finomra kockázva", qty: 1, unit: "db" },
          { name: "Érett paradicsom és tv-paprika, apróra kockázva", qty: 120, unit: "g" },
          { name: "Magyar édesnemes fűszerpaprika", qty: 2, unit: "tk" },
          { name: "Sűrű görögjoghurt", qty: 75, unit: "g" },
          { name: "Teljes kiőrlésű tönkölyliszt (a galuskához)", qty: 130, unit: "g" },
          { name: "Tojás + 70 ml víz (a galuskához)", qty: 1, unit: "db" },
          { name: "Friss petrezselyemzöld, aprítva", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A gomba és a pörköltalap előkészítése",
            minutes: 10,
            steps: [
              {
                heading: "Tisztítás és darabolás",
                minutes: 10,
                text: "Töröld tisztára és vágd nagyobb negyedekre a gombákat, a hagymát, paradicsomot és paprikát pedig kockázd egészen apróra."
              }
            ]
          },
          {
            title: "A paprikás gombapörkölt főzése",
            minutes: 18,
            steps: [
              {
                heading: "Üvegesítés és fűszerpaprika",
                minutes: 8,
                text: "Párold üvegesre a hagymát és a paprikát olívaolajon 7 perc alatt. Húzd le a tűzről, keverd el benne az édesnemes paprikát, majd add hozzá a paradicsomot."
              },
              {
                heading: "A gomba saját levében párolása",
                minutes: 10,
                text: "Forgasd rá a gombát, sózd meg, és fedő alatt, közepes lángon főzd 10 percig, amíg sűrű, ízes szaftot enged."
              }
            ]
          },
          {
            title: "Tönkölygaluska és selymesítés",
            minutes: 10,
            steps: [
              {
                heading: "A tönkölygaluska kifőzése",
                minutes: 6,
                text: "Keverd össze a tönkölylisztet a tojással, vízzel és csipet sóval, majd szaggasd lobogó sós vízbe; főzd 2 percig, amíg feljön a tetejére, és szűrd le."
              },
              {
                heading: "Hőkiegyenlítés joghurttal és petrezselyem",
                minutes: 4,
                text: "Keverj egy kanál forró szaftot a görögjoghurtba, a tűzről levéve forgasd vissza a gombapörköltbe, szórd meg friss petrezselyemmel, és a meleg galuskával tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-fresh-basil-pine-nut-pesto-pasta",
      category: "everyday",
      image: "./images/everyday-basil-pesto-pasta.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 22,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Homemade Fresh Basil & Pine Nut Pesto Pasta with Crisp Green Beans",
        excerpt:
          "Ligurian-inspired whole-grain fusilli coated in vibrant home-pounded sweet basil, toasted pine nut, and extra virgin olive oil pesto with tender green beans.",
        description: [
          "Jarred supermarket pesto often tastes dull and oily compared to fresh garden basil pulsed for thirty seconds at home with lightly toasted pine nuts, garlic, parmesan, and cold-pressed olive oil.",
          "Following the classic Ligurian tradition of boiling tender green beans right in the pasta pot adds natural vegetable volume, fibre, and crunch to a beloved 20-minute regular-day supper."
        ],
        highlights: ["Ligurian Tradition", "Fresh Raw Herbs", "22-Minute Supper"],
        ingredients: [
          { name: "Whole-grain or durum fusilli / trofie pasta", qty: 180, unit: "g" },
          { name: "Fresh sweet basil leaves, packed", qty: 55, unit: "g" },
          { name: "Pine nuts (lightly toasted)", qty: 30, unit: "g" },
          { name: "Fine green beans, trimmed & halved", qty: 150, unit: "g" },
          { name: "Aged Parmigiano-Reggiano, grated", qty: 30, unit: "g" },
          { name: "Small garlic clove", qty: 1, unit: "clove" },
          { name: "Extra virgin olive oil", qty: 2.5, unit: "tbsp" },
          { name: "Squeeze of lemon juice & sea salt", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Toasting Pine Nuts & Trimming Beans",
            minutes: 6,
            steps: [
              {
                heading: "Lightly toast pine nuts & cool",
                minutes: 3,
                text: "Bring salted water to a boil. Toast pine nuts in a dry pan over low heat for 2 to 3 minutes until golden, then tip onto a cool plate so they do not warm the basil."
              },
              {
                heading: "Trim green beans",
                minutes: 3,
                text: "Trim and halve the tender green beans into bite-sized lengths."
              }
            ]
          },
          {
            title: "Boiling Pasta & Green Beans Together",
            minutes: 11,
            steps: [
              {
                heading: "Boil pasta & add beans for final 4 minutes",
                minutes: 11,
                text: "Boil the pasta in salted water, dropping the green beans into the same pot for the final 4 minutes until al dente; reserve 60 ml cooking water and drain."
              }
            ]
          },
          {
            title: "Cold-Pulsing Emerald Pesto & Toss",
            minutes: 5,
            steps: [
              {
                heading: "Pulse fresh pesto & toss off the stove",
                minutes: 5,
                text: "Pulse cooled pine nuts, garlic, basil leaves, lemon squeeze, and olive oil briefly until bright green, stir in grated parmesan, loosen with warm pasta water in a bowl, and toss gently with pasta and green beans (never cook raw pesto over direct heat)."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Házi bazsalikomos-fenyőmagos pesztós tészta zsenge zöldbabbal",
        excerpt:
          "Frissen aprított édes bazsalikomból, pirított fenyőmagból, parmezánból és extra szűz olívaolajból készült élénkzöld házi pesztó tésztával és roppanós zöldbabbal.",
        description: [
          "A friss bazsalikomlevelekből, enyhén megpirított fenyőmagból és hidegen sajtolt olívaolajból otthon, fél perc alatt elkészített pesztó összehasonlíthatatlanul üdébb és illatosabb bármely üveges változatnál.",
          "Az eredeti liguriai szokást követve zsenge zöldbabot főzünk a tészta mellé ugyanabban a fazékban, így huszonkét perc alatt rostban gazdag, könnyű hétköznapi vacsora születik."
        ],
        highlights: ["Liguriai hagyomány", "Friss nyers bazsalikom", "22 perc alatt kész"],
        ingredients: [
          { name: "Teljes kiőrlésű vagy durum fusilli tészta", qty: 180, unit: "g" },
          { name: "Friss édes bazsalikomlevél", qty: 55, unit: "g" },
          { name: "Fenyőmag, enyhén megpirítva", qty: 30, unit: "g" },
          { name: "Zsenge zöldbab, félbevágva", qty: 150, unit: "g" },
          { name: "Frissen reszelt parmezán", qty: 30, unit: "g" },
          { name: "Kis gerezd fokhagyma", qty: 1, unit: "gerezd" },
          { name: "Extra szűz olívaolaj", qty: 2.5, unit: "ek" },
          { name: "Pár csepp citromlé és tengeri só", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Fenyőmag pirítása és zöldbab előkészítése",
            minutes: 6,
            steps: [
              {
                heading: "A fenyőmag illatosítása és lehűtése",
                minutes: 3,
                text: "Forralj sós vizet. Száraz serpenyőben, kis lángon pirítsd világosra a fenyőmagot 2–3 perc alatt, majd borítsd hideg tányérra, hogy ne melegítse fel a bazsalikomot."
              },
              {
                heading: "A zöldbab darabolása",
                minutes: 3,
                text: "Tisztítsd meg és vágd falatnyi darabokra a zsenge zöldbabot."
              }
            ]
          },
          {
            title: "Tészta és zöldbab együttes főzése",
            minutes: 11,
            steps: [
              {
                heading: "Egyfazekas főzés",
                minutes: 11,
                text: "Főzd a tésztát sós vízben, az utolsó 4 percre dobd mellé a zöldbabot is, merj ki 60 ml főzővizet, majd szűrd le."
              }
            ]
          },
          {
            title: "A friss pesztó elkészítése és átforgatás",
            minutes: 5,
            steps: [
              {
                heading: "Gyors krémesítés hőkezelés nélkül",
                minutes: 5,
                text: "Aprítógépben vagy mozsárban dolgozd össze a kihűlt fenyőmagot, fokhagymát, bazsalikomot, pár csepp citromlevet és az olívaolajat, keverd hozzá a parmezánt, lazítsd kevés főzővízzel, és a tűztől távol forgasd össze a tésztával."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-red-lentil-tomato-spinach-dahl",
      category: "everyday",
      image: "./images/everyday-red-lentil-dahl.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 30,
      prepMinutes: 7,
      defaultServings: 2,
      en: {
        title: "Warming Red Lentil, Tomato & Baby Spinach One-Pot Dahl",
        excerpt:
          "Velvety split red lentils simmered with fresh ginger, turmeric, cumin, ripe tomatoes, and wilted spinach alongside fluffy basmati rice.",
        description: [
          "Split red lentils require zero soaking and melt into a creamy, protein-packed stew in twenty minutes, making this one-pot dahl one of the smartest, most economical weekday dinners in any pantry.",
          "Tempered mildly with toasted cumin, ginger, and turmeric rather than heavy cream, and folded with fresh baby spinach, it nourishes deeply on busy evenings."
        ],
        highlights: ["100% Vegan Pantry", "Budget Superfood", "High Fibre & Iron"],
        ingredients: [
          { name: "Split red lentils, rinsed", qty: 160, unit: "g" },
          { name: "Chopped ripe tomatoes", qty: 200, unit: "g" },
          { name: "Low-sodium vegetable stock", qty: 420, unit: "ml" },
          { name: "Light coconut milk", qty: 80, unit: "ml" },
          { name: "Fresh baby spinach", qty: 90, unit: "g" },
          { name: "Yellow onion, finely diced", qty: 1, unit: "pc" },
          { name: "Fresh ginger & garlic, grated", qty: 1.5, unit: "tbsp" },
          { name: "Cumin, turmeric & garam masala", qty: 1.5, unit: "tsp" },
          { name: "Cooked basmati rice & fresh lime", qty: 220, unit: "g" }
        ],
        sections: [
          {
            title: "Rinsing Lentils & Aromatics",
            minutes: 7,
            steps: [
              {
                heading: "Dice onion & rinse red lentils",
                minutes: 7,
                text: "Rinse split red lentils until water runs clear, finely dice the onion, and grate the fresh ginger and garlic."
              }
            ]
          },
          {
            title: "Blooming Spices & Simmering Dahl",
            minutes: 20,
            steps: [
              {
                heading: "Sauté aromatics & warm spices",
                minutes: 5,
                text: "Soften onion in 1 teaspoon olive oil for 4 minutes, then stir in ginger, garlic, cumin, turmeric, and garam masala for 1 minute."
              },
              {
                heading: "Simmer red lentils creamy",
                minutes: 15,
                text: "Add red lentils, chopped tomatoes, vegetable stock, and light coconut milk; simmer gently uncovered for 15 minutes, stirring occasionally, until thick and velvety."
              }
            ]
          },
          {
            title: "Spinach Wilt & Lime Finish",
            minutes: 3,
            steps: [
              {
                heading: "Fold in baby spinach & squeeze lime",
                minutes: 3,
                text: "Fold baby spinach into the hot dahl for 2 minutes until wilted, brighten with fresh lime juice, and ladle alongside warm basmati rice."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Melengető vöröslencse-dahl paradicsommal, spenóttal és basmati rizzsel",
        excerpt:
          "Áztatás nélkül húsz perc alatt krémesre fővő vöröslencse-ragu friss gyömbérrel, kurkumával, paradicsommal és bébispenóttal.",
        description: [
          "A hántolt vöröslencsét nem kell beáztatni, és húsz perc alatt természetesen krémes, fehérjében gazdag egytálétellé fő — a rohanós hétköznapok egyik legolcsóbb és legtáplálóbb kamraétele.",
          "Friss gyömbérrel, kurkumával, kevés könnyű kókusztejjel és a végén beleforgatott bébispenóttal könnyen emészthető, melengető vacsora."
        ],
        highlights: ["100% növényi", "Olcsó kamraétel", "Magas rost és vas"],
        ingredients: [
          { name: "Vöröslencse, alaposan átmosva", qty: 160, unit: "g" },
          { name: "Darabolt paradicsom", qty: 200, unit: "g" },
          { name: "Sószegény zöldségalaplé", qty: 420, unit: "ml" },
          { name: "Könnyű kókusztej", qty: 80, unit: "ml" },
          { name: "Friss bébispenót", qty: 90, unit: "g" },
          { name: "Vöröshagyma, finomra kockázva", qty: 1, unit: "db" },
          { name: "Friss gyömbér és fokhagyma, reszelve", qty: 1.5, unit: "ek" },
          { name: "Római kömény, kurkuma és garam masala", qty: 1.5, unit: "tk" },
          { name: "Főtt basmati rizs és lime", qty: 220, unit: "g" }
        ],
        sections: [
          {
            title: "Előkészítés",
            minutes: 7,
            steps: [
              {
                heading: "Lencsemosás és aprítás",
                minutes: 7,
                text: "Öblítsd át a vöröslencsét, kockázd apróra a hagymát, és reszeld le a gyömbért meg a fokhagymát."
              }
            ]
          },
          {
            title: "Fűszerek pirítása és főzés",
            minutes: 20,
            steps: [
              {
                heading: "Az illatos alap készítése",
                minutes: 5,
                text: "Párold meg a hagymát kevés olajon 4 perc alatt, majd pirítsd hozzá a gyömbért, fokhagymát és a fűszereket 1 percig."
              },
              {
                heading: "A vöröslencse krémesre főzése",
                minutes: 15,
                text: "Add hozzá a lencsét, a paradicsomot, az alaplevet és a kókusztejet, majd gyöngyözve főzd 15 percig sűrűre."
              }
            ]
          },
          {
            title: "Spenótos-lime-os befejezés",
            minutes: 3,
            steps: [
              {
                heading: "Frissítés és tálalás",
                minutes: 3,
                text: "Forgasd a forró dahlba a bébispenótot 2 percre, facsard rá a lime levét, és meleg basmati rizzsel kínáld."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-hungarian-fresh-green-pea-soup",
      category: "everyday",
      image: "./images/everyday-green-pea-soup.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 30,
      prepMinutes: 10,
      defaultServings: 3,
      en: {
        title: "Light Home-Style Hungarian Green Pea & Root Vegetable Soup",
        excerpt:
          "Clear golden vegetable broth brimming with sweet tender green peas, sliced carrots, parsnip, and tiny handmade egg-semolina pinched dumplings.",
        description: [
          "Every Hungarian household grows up on zöldborsóleves — sweet green pea soup perfumed with fresh parsley. By skipping heavy flour-and-lard roux and letting slowly sweated carrots and parsnips naturally sweeten the clear golden broth, the soup stays feather-light.",
          "Tiny pinched egg-and-spelt csipetke noodles cooked straight in the simmering pot make it comforting enough for an everyday lunch."
        ],
        highlights: ["Hungarian Family Classic", "Roux-Free Clear Broth", "Light & Hydrating"],
        ingredients: [
          { name: "Sweet tender green peas", qty: 300, unit: "g" },
          { name: "Carrots, peeled & sliced into coins", qty: 180, unit: "g" },
          { name: "Parsnip & small piece celeriac, diced", qty: 140, unit: "g" },
          { name: "Low-sodium vegetable stock", qty: 900, unit: "ml" },
          { name: "Fresh flat-leaf parsley, finely chopped", qty: 3, unit: "tbsp" },
          { name: "Free-range egg (for light csipetke)", qty: 1, unit: "pc" },
          { name: "Whole-spelt or durum flour", qty: 55, unit: "g" },
          { name: "Extra virgin olive oil & sea salt", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Slicing Soup Roots & Dough Pinching",
            minutes: 10,
            steps: [
              {
                heading: "Slice carrots & parsnip",
                minutes: 6,
                text: "Slice carrots into neat thin coins and dice the parsnip and celeriac."
              },
              {
                heading: "Knead quick csipetke dough",
                minutes: 4,
                text: "Knead the egg, flour, and a tiny pinch of salt in a small bowl into a firm little dough ball."
              }
            ]
          },
          {
            title: "Sweating Vegetables & Golden Broth",
            minutes: 16,
            steps: [
              {
                heading: "Gently sweat roots & peas with parsley",
                minutes: 5,
                text: "Warm olive oil in a soup pot over medium-low heat, toss in carrots, parsnip, celeriac, green peas, and half the parsley, and sweat covered for 5 minutes so natural sweetness releases."
              },
              {
                heading: "Simmer clear broth & pinch in csipetke",
                minutes: 11,
                text: "Pour in hot vegetable stock, bring to a gentle simmer for 6 minutes, then pinch fingernail-sized dough bits straight into the pot and simmer 5 more minutes."
              }
            ]
          },
          {
            title: "Fresh Parsley Ladling",
            minutes: 4,
            steps: [
              {
                heading: "Finish with fresh parsley",
                minutes: 4,
                text: "Taste for salt and cracked pepper, scatter remaining bright green parsley across the surface, and ladle piping hot."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Könnyű, házias zöldborsóleves sárgarépával és tönkölycsipetkével",
        excerpt:
          "Rántás nélkül készült, aranyszínű házi zöldborsóleves édes sárgarépával, fehérrépával, friss petrezselyemmel és apró kézi csipetkével.",
        description: [
          "A klasszikus magyar zöldborsóleves nehéz lisztes rántás nélkül a legüdítőbb: ha a sárgarépát, a petrezselyemgyökeret és a zsenge borsót kevés olívaolajon, fedő alatt saját gőzében megfonnyasztjuk felöntés előtt, természetesen édes, tiszta levest kapunk.",
          "A fazékba csipkedett apró házi tönkölycsipetke igazi otthonos hétköznapi ebéddé teszi."
        ],
        highlights: ["Magyar családi kedvenc", "Rántásmentes, könnyű", "Friss zöldségekből"],
        ingredients: [
          { name: "Zsenge zöldborsó", qty: 300, unit: "g" },
          { name: "Sárgarépa, vékony karikákra vágva", qty: 180, unit: "g" },
          { name: "Petrezselyemgyökér és kis darab zeller, kockázva", qty: 140, unit: "g" },
          { name: "Sószegény zöldségalaplé", qty: 900, unit: "ml" },
          { name: "Friss petrezselyemzöld, finomra vágva", qty: 3, unit: "ek" },
          { name: "Szabadtartású tojás (a csipetkéhez)", qty: 1, unit: "db" },
          { name: "Teljes kiőrlésű tönköly- vagy durumliszt", qty: 55, unit: "g" },
          { name: "Extra szűz olívaolaj és tengeri só", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Zöldségek darabolása és csipetketészta",
            minutes: 10,
            steps: [
              {
                heading: "A gyökérzöldségek felvágása",
                minutes: 6,
                text: "Karikázd fel vékonyan a sárgarépát, a fehérrépát és a zellert pedig vágd apró kockákra."
              },
              {
                heading: "A csipetke összegyúrása",
                minutes: 4,
                text: "Gyúrd kemény kis gombóccá a tojást a liszttel és egy csipet sóval."
              }
            ]
          },
          {
            title: "Párolás és gyöngyöző főzés",
            minutes: 16,
            steps: [
              {
                heading: "A zöldségek és a borsó gőzölése",
                minutes: 5,
                text: "Olívaolajon, kis lángon, fedő alatt párold együtt 5 percig a répát, fehérrépát, zellert, borsót és a petrezselyem felét."
              },
              {
                heading: "Felöntés és csipetke kifőzése",
                minutes: 11,
                text: "Öntsd fel a forró alaplével, főzd 6 percig, majd csipkedd bele a tésztát, és főzd további 5 percig."
              }
            ]
          },
          {
            title: "Petrezselymes tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Friss zöldfűszer a végén",
                minutes: 4,
                text: "Ízesítsd sóval, borssal, szórd meg a maradék friss petrezselyemmel, és forrón tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-pan-roasted-chicken-cucumber-salad",
      category: "everyday",
      image: "./images/everyday-chicken-cucumber-salad.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 26,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Golden Pan-Roasted Chicken Cutlets with Dill Cucumber-Yoghurt Salad",
        excerpt:
          "Juicy garlic-paprika pan-seared chicken breast cutlets served with chilled Hungarian-style shaved cucumber salad in light garlic-dill Greek yoghurt.",
        description: [
          "Across Central Europe, golden roast chicken paired with cool uborkasaláta (shaved cucumber salad) is the quintessential Tuesday dinner.",
          "Refreshing the cucumber salad with thick probiotic Greek yoghurt, fresh dill, garlic, and white wine vinegar — without refined sugar — alongside parsley steamed potatoes keeps this everyday favourite crisp and light."
        ],
        highlights: ["Everyday Comfort", "Sugar-Free Cucumber Salad", "High Protein"],
        ingredients: [
          { name: "Chicken breast fillets, sliced into 4 thin cutlets", qty: 320, unit: "g" },
          { name: "English cucumber, paper-thinly sliced", qty: 300, unit: "g" },
          { name: "Baby potatoes, boiled & halved", qty: 260, unit: "g" },
          { name: "Thick Greek yoghurt", qty: 90, unit: "g" },
          { name: "Fresh dill & parsley, chopped", qty: 3, unit: "tbsp" },
          { name: "Garlic clove, grated", qty: 1, unit: "clove" },
          { name: "White wine vinegar", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil & sweet paprika", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Shaving Cucumber & Salting",
            minutes: 10,
            steps: [
              {
                heading: "Slice cucumber wafer-thin & lightly salt",
                minutes: 10,
                text: "Slice the cucumber paper-thin, toss in a colander with a pinch of salt for 6 minutes to release excess water, then gently squeeze and mix with Greek yoghurt, garlic, vinegar, and dill."
              }
            ]
          },
          {
            title: "Boiling Parsley Potatoes & Searing Cutlets",
            minutes: 13,
            steps: [
              {
                heading: "Simmer halved baby potatoes",
                minutes: 13,
                text: "Boil halved baby potatoes in salted water for 12 to 13 minutes until tender, while pan-searing seasoned chicken cutlets in olive oil for 3.5 minutes per side until golden."
              }
            ]
          },
          {
            title: "Plating",
            minutes: 3,
            steps: [
              {
                heading: "Toss parsley potatoes & serve with cool salad",
                minutes: 3,
                text: "Toss drained potatoes with chopped parsley, plate beside golden chicken cutlets, and serve with a bowl of cool dill cucumber salad dusted with a pinch of sweet paprika."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Serpenyőben sült natúr csirkemell joghurtos-kapros uborkasalátával",
        excerpt:
          "Szaftosra sütött fokhagymás natúr csirkemellszeletek petrezselymes újburgonyával és cukormentes, kapros-görögjoghurtos házi uborkasalátával.",
        description: [
          "A natúr sült csirkemell petrezselymes burgonyával és hűs uborkasalátával az egyik legmegbízhatóbb hazai hétköznapi ebéd vagy vacsora.",
          "Az uborkasalátát kristálycukros lé helyett sűrű görögjoghurttal, reszelt fokhagymával és bőséges friss kaporral keverjük ki, így üde, fehérjedús és könnyű marad."
        ],
        highlights: ["Házias hétköznapi ebéd", "Cukormentes uborkasaláta", "Magas fehérje"],
        ingredients: [
          { name: "Csirkemellfilé, 4 vékony szeletre vágva", qty: 320, unit: "g" },
          { name: "Kígyóuborka, egészen vékonyra gyalulva", qty: 300, unit: "g" },
          { name: "Apró burgonya, felezve", qty: 260, unit: "g" },
          { name: "Sűrű görögjoghurt", qty: 90, unit: "g" },
          { name: "Friss kapor és petrezselyem, aprítva", qty: 3, unit: "ek" },
          { name: "Fokhagymagerezd, finomra reszelve", qty: 1, unit: "gerezd" },
          { name: "Fehérborecet", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj és csipet fűszerpaprika", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A kapros uborkasaláta elkészítése",
            minutes: 10,
            steps: [
              {
                heading: "Gyalulás és joghurtos kikeverés",
                minutes: 10,
                text: "Gyaluld papírvékonyra az uborkát, enyhén sózva hagyd állni 6 percig, nyomkodd ki gyengéden, majd forgasd össze a görögjoghurttal, fokhagymával, ecettel és kaporral."
              }
            ]
          },
          {
            title: "Burgonyafőzés és csirkesütés",
            minutes: 13,
            steps: [
              {
                heading: "Párhuzamos főzés és serpenyős sütés",
                minutes: 13,
                text: "Főzd puhára a felezett burgonyát sós vízben 12–13 perc alatt; közben olívaolajon süsd aranybarnára a sózott-borsozott csirkemellszeleteket oldalanként 3,5 percig."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Petrezselymes burgonya és hűs saláta",
                minutes: 3,
                text: "Forgasd össze a leszűrt burgonyát aprított petrezselyemmel, és tálald a szaftos csirkemell meg a hűs uborkasaláta mellett."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-one-tray-baked-fish-potatoes-tomatoes",
      category: "everyday",
      image: "./images/everyday-baked-fish-potatoes.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 36,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "One-Tray Baked White Fish with Thin Potatoes, Tomatoes & Herbs",
        excerpt:
          "Mediterranean weeknight traybake layering wafer-thin golden potato slices underneath flaky hake or cod fillets, cherry tomatoes, and oregano.",
        description: [
          "Slicing potatoes thinly into 3 mm rounds allows them to bake tender and golden on a flat sheet before laying lean white fish fillets on top for the final twelve minutes.",
          "With only one tray to wash and minimal olive oil, it makes eating clean seafood on a Wednesday evening completely effortless."
        ],
        highlights: ["Single-Tray Cleanup", "Lean White Fish", "Gluten-Free"],
        ingredients: [
          { name: "Hake, haddock or cod fillets", qty: 300, unit: "g" },
          { name: "Waxy potatoes, sliced 3 mm thin", qty: 300, unit: "g" },
          { name: "Cherry tomatoes, halved", qty: 180, unit: "g" },
          { name: "Red onion, thinly sliced", qty: 0.5, unit: "pc" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Fresh parsley, oregano & lemon wedges", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Thin Potato Layering",
            minutes: 8,
            steps: [
              {
                heading: "Slice 3 mm potato coins",
                minutes: 8,
                text: "Preheat oven to 205 °C. Slice scrubbed potatoes into thin 3 mm rounds and toss on a lined tray with red onion, 1 tablespoon olive oil, oregano, and salt."
              }
            ]
          },
          {
            title: "Two-Stage Tray Bake",
            minutes: 25,
            steps: [
              {
                heading: "Crisp the potato bed",
                minutes: 13,
                text: "Roast the potato and onion layer at 205 °C for 13 minutes until starting to turn golden."
              },
              {
                heading: "Bake white fish & cherry tomatoes on top",
                minutes: 12,
                text: "Lay seasoned white fish fillets and halved cherry tomatoes over the potatoes with garlic and remaining olive oil; bake 12 minutes until fish flakes easily."
              }
            ]
          },
          {
            title: "Lemon & Herb Service",
            minutes: 3,
            steps: [
              {
                heading: "Scatter parsley & squeeze lemon",
                minutes: 3,
                text: "Sprinkle chopped parsley over the hot tray and serve straight onto plates with fresh lemon wedges."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egytepsis sült fehér húsú hal burgonyával, paradicsommal és fűszerekkel",
        excerpt:
          "Vékonyra karikázott sült burgonyaágyon omlósra sült tengeri fehér halfilé lédús koktélparadicsommal, lilahagymával és oregánóval.",
        description: [
          "Ha a burgonyát 3 milliméter vékony karikákra vágjuk, tíz-tizenhárom perc elősütés után tökéletes ágyat ad a gyorsan átsülő, sovány fehér halfilének.",
          "Mindössze egyetlen tepsit kell elmosogatni utána, így a hét közepén is könnyedén kerülhet friss hal az asztalra."
        ],
        highlights: ["Egytepsis vacsora", "Sovány fehér hal", "Gluténmentes"],
        ingredients: [
          { name: "Tőkehal- vagy hekkfilé", qty: 300, unit: "g" },
          { name: "Burgonya, 3 mm vékony karikákra vágva", qty: 300, unit: "g" },
          { name: "Koktélparadicsom, félbevágva", qty: 180, unit: "g" },
          { name: "Lilahagyma, vékonyra szeletelve", qty: 0.5, unit: "db" },
          { name: "Fokhagymagerezd, aprítva", qty: 2, unit: "gerezd" },
          { name: "Friss petrezselyem, oregánó és citrom", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "A burgonyaágy előkészítése",
            minutes: 8,
            steps: [
              {
                heading: "Vékony karikázás",
                minutes: 8,
                text: "Melegítsd elő a sütőt 205 °C-ra. Vágd vékony karikákra a burgonyát, és forgasd össze sütőpapíros tepsin a hagymával, 1 evőkanál olívaolajjal, oregánóval és sóval."
              }
            ]
          },
          {
            title: "Kétlépcsős sütés",
            minutes: 25,
            steps: [
              {
                heading: "A burgonya elősütése",
                minutes: 13,
                text: "Süsd a burgonyát 13 percig 205 °C-on."
              },
              {
                heading: "A hal és a paradicsom rásütése",
                minutes: 12,
                text: "Fektesd a fűszerezett halfiléket és a felezett paradicsomot a burgonyára a fokhagymával, csepegtesd meg a maradék olajjal, és süsd további 12 percig."
              }
            ]
          },
          {
            title: "Citromos tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Petrezselyemmel és citrommal",
                minutes: 3,
                text: "Szórd meg friss petrezselyemmel, és citromgerezdekkel kínáld."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-cauliflower-chickpea-golden-curry",
      category: "everyday",
      image: "./images/everyday-cauliflower-chickpea-curry.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 32,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Everyday Cauliflower, Chickpea & Sweet Pea Golden Curry",
        excerpt:
          "Tender cauliflower florets, protein-rich chickpeas, and green peas simmered in a mild turmeric-coriander tomato-coconut sauce.",
        description: [
          "Cruciferous cauliflower florets absorb warm spices like a sponge while keeping the dish light in calories and high in sulforaphane antioxidants.",
          "Paired with chickpeas and sweet green peas in a balanced tomato and light coconut broth, it stores even better for next-day lunches."
        ],
        highlights: ["100% Plant-Based", "Batch-Cook Friendly", "Anti-Inflammatory"],
        ingredients: [
          { name: "Cauliflower head, cut into small florets", qty: 320, unit: "g" },
          { name: "Cooked chickpeas, rinsed", qty: 220, unit: "g" },
          { name: "Green peas", qty: 100, unit: "g" },
          { name: "Crushed tomatoes", qty: 180, unit: "g" },
          { name: "Light coconut milk", qty: 140, unit: "ml" },
          { name: "Yellow onion, diced", qty: 1, unit: "pc" },
          { name: "Fresh ginger & garlic, minced", qty: 1.5, unit: "tbsp" },
          { name: "Mild curry powder, turmeric & coriander", qty: 2, unit: "tsp" },
          { name: "Fresh coriander & lime", qty: 2, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Cutting Florets & Aromatics",
            minutes: 8,
            steps: [
              {
                heading: "Trim cauliflower & dice onion",
                minutes: 8,
                text: "Cut cauliflower into bite-sized florets, dice the onion, and mince fresh ginger and garlic."
              }
            ]
          },
          {
            title: "Golden Curry Simmer",
            minutes: 20,
            steps: [
              {
                heading: "Sauté onion & toast curry spices",
                minutes: 5,
                text: "Soften onion in 1 teaspoon oil for 4 minutes, then toast ginger, garlic, curry powder, and turmeric for 1 minute."
              },
              {
                heading: "Simmer cauliflower & chickpeas",
                minutes: 15,
                text: "Add cauliflower, chickpeas, crushed tomatoes, light coconut milk, and 80 ml water; simmer covered for 15 minutes until cauliflower is tender."
              }
            ]
          },
          {
            title: "Green Pea & Lime Finish",
            minutes: 4,
            steps: [
              {
                heading: "Stir in sweet peas & coriander",
                minutes: 4,
                text: "Stir in green peas for the final 3 minutes so they stay bright green, squeeze fresh lime juice, and scatter coriander leaves."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Hétköznapi karfiolos-csicseriborsós aranyló zöldségcurry",
        excerpt:
          "Roppanósra főtt karfiolrózsák, fehérjedús csicseriborsó és zöldborsó selymes, kurkumás-paradicsomos könnyű kókusztejes mártásban.",
        description: [
          "A keresztesvirágú karfiol szivacsként szívja magába a melengető fűszereket, miközben alacsony kalóriatartalmú és antioxidánsokban gazdag.",
          "A csicseriborsóval és zöldborsóval kiegészítve kiadós növényi főétel, amely másnapra még jobban összeérik."
        ],
        highlights: ["100% növényi", "Másnapra is kiváló", "Gyulladáscsökkentő"],
        ingredients: [
          { name: "Friss karfiol, falatnyi rózsákra szedve", qty: 320, unit: "g" },
          { name: "Főtt csicseriborsó, átöblítve", qty: 220, unit: "g" },
          { name: "Zöldborsó", qty: 100, unit: "g" },
          { name: "Darabolt paradicsom", qty: 180, unit: "g" },
          { name: "Könnyű kókusztej", qty: 140, unit: "ml" },
          { name: "Vöröshagyma, kockázva", qty: 1, unit: "db" },
          { name: "Friss gyömbér és fokhagyma, aprítva", qty: 1.5, unit: "ek" },
          { name: "Enyhe currypor, kurkuma és őrölt koriander", qty: 2, unit: "tk" },
          { name: "Friss koriander és lime", qty: 2, unit: "ek" }
        ],
        sections: [
          {
            title: "Előkészítés",
            minutes: 8,
            steps: [
              {
                heading: "Karfiol rózsákra szedése",
                minutes: 8,
                text: "Szedd kis rózsákra a karfiolt, kockázd fel a hagymát, és aprítsd fel a gyömbért meg a fokhagymát."
              }
            ]
          },
          {
            title: "Az aranyló curry főzése",
            minutes: 20,
            steps: [
              {
                heading: "A fűszerek illatosítása",
                minutes: 5,
                text: "Fonnyaszd a hagymát 4 percig, majd pirítsd hozzá a gyömbért, fokhagymát és a fűszereket 1 percig."
              },
              {
                heading: "Párolás fedő alatt",
                minutes: 15,
                text: "Add hozzá a karfiolt, a csicseriborsót, a paradicsomot, a kókusztejet és 80 ml vizet, majd lefedve főzd 15 percig."
              }
            ]
          },
          {
            title: "Zöldborsós befejezés",
            minutes: 4,
            steps: [
              {
                heading: "Borsó és friss lime",
                minutes: 4,
                text: "Keverd bele a zöldborsót 3 percre, facsard rá a lime levét, és friss korianderrel tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-baked-turkey-meatballs-tomato-sauce",
      category: "everyday",
      image: "./images/everyday-turkey-meatballs-tomato.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 35,
      prepMinutes: 12,
      defaultServings: 2,
      en: {
        title: "Oven-Baked Lean Turkey & Courgette Meatballs in Herb Tomato Sauce",
        excerpt:
          "Tender baked turkey meatballs kept extra moist with finely grated courgette and rolled oats, simmered briefly in oregano tomato passata.",
        description: [
          "Folding finely grated raw courgette directly into lean minced turkey breast adds invisible vegetable moisture so oven-baked meatballs turn out pillowy without pork fat or oil frying.",
          "Simmered for five minutes in fragrant basil-oregano tomato passata, they pair wonderfully with polenta, brown rice, or crusty bread."
        ],
        highlights: ["Hidden Courgette Moisture", "Oven-Baked Lean", "Family Favourite"],
        ingredients: [
          { name: "Lean minced turkey breast", qty: 300, unit: "g" },
          { name: "Small courgette, finely grated", qty: 110, unit: "g" },
          { name: "Fine rolled oats", qty: 3, unit: "tbsp" },
          { name: "Free-range egg", qty: 1, unit: "pc" },
          { name: "Tomato passata (pureed tomatoes)", qty: 320, unit: "g" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Dried oregano & fresh basil", qty: 2, unit: "tbsp" },
          { name: "Grated parmesan & olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Mixing & Rolling Courgette-Turkey Meatballs",
            minutes: 12,
            steps: [
              {
                heading: "Combine turkey, grated courgette & oats",
                minutes: 7,
                text: "Preheat oven to 200 °C. Mix minced turkey, grated courgette, fine oats, egg, half the garlic, oregano, and sea salt gently by hand."
              },
              {
                heading: "Roll 12 uniform meatballs",
                minutes: 5,
                text: "Roll with damp hands into 12 walnut-sized meatballs on a parchment-lined baking sheet."
              }
            ]
          },
          {
            title: "Oven Baking & Simmering Tomato Passata",
            minutes: 18,
            steps: [
              {
                heading: "Bake meatballs golden",
                minutes: 15,
                text: "Bake at 200 °C for 15 minutes until lightly golden and cooked through."
              },
              {
                heading: "Warm garlic-herb passata",
                minutes: 3,
                text: "Meanwhile simmer tomato passata in a skillet with olive oil, remaining garlic, and basil."
              }
            ]
          },
          {
            title: "Marrying in the Sauce",
            minutes: 5,
            steps: [
              {
                heading: "Coat meatballs in hot tomato sauce",
                minutes: 5,
                text: "Transfer baked meatballs into the simmering tomato skillet for 4 to 5 minutes, dust lightly with parmesan and torn basil, and serve."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sütőben sült sovány pulykahúsgombócok cukkinivel és paradicsomszósszal",
        excerpt:
          "Reszelt cukkinivel és zabpehellyel szaftosított, sütőben sült könnyű pulykahúsgombócok bazsalikomos-oregánós házi paradicsommártásban.",
        description: [
          "A sovány darált pulykamellhez kevert finomra reszelt cukkini sütés közben belülről tartja puhán és szaftosan a húsgombócokat, így bő olajban sütés nélkül is omlósak lesznek.",
          "Illatos, fokhagymás-bazsalikomos paradicsommártásban átforgatva az egész család egyik kedvenc hétköznapi vacsorája."
        ],
        highlights: ["Rejtett zöldséggel szaftos", "Sütőben sült", "Családi kedvenc"],
        ingredients: [
          { name: "Sovány darált pulykamell", qty: 300, unit: "g" },
          { name: "Kisebb cukkini, finomra reszelve", qty: 110, unit: "g" },
          { name: "Apró szemű zabpehely", qty: 3, unit: "ek" },
          { name: "Szabadtartású tojás", qty: 1, unit: "db" },
          { name: "Paradicsompüré (passata)", qty: 320, unit: "g" },
          { name: "Fokhagymagerezd, aprítva", qty: 2, unit: "gerezd" },
          { name: "Oregánó és friss bazsalikom", qty: 2, unit: "ek" },
          { name: "Reszelt parmezán és olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "A húsgombócok bekeverése és formázása",
            minutes: 12,
            steps: [
              {
                heading: "Massza összeállítása",
                minutes: 7,
                text: "Melegítsd elő a sütőt 200 °C-ra. Dolgozd össze a darált pulykát a reszelt cukkinivel, zabpehellyel, tojással, a fokhagyma felével, oregánóval és sóval."
              },
              {
                heading: "12 gombóc formázása",
                minutes: 5,
                text: "Nedves kézzel formázz 12 diónyi gombócot sütőpapíros tepsire."
              }
            ]
          },
          {
            title: "Sütés és paradicsomszósz",
            minutes: 18,
            steps: [
              {
                heading: "A gombócok megsütése",
                minutes: 15,
                text: "Süsd 200 °C-on 15 percig aranybarnára."
              },
              {
                heading: "A fokhagymás passata főzése",
                minutes: 3,
                text: "Közben serpenyőben rotyogtasd össze a paradicsompürét az olívaolajjal, maradék fokhagymával és bazsalikommal."
              }
            ]
          },
          {
            title: "Összeforralás",
            minutes: 5,
            steps: [
              {
                heading: "Átforgatás a mártásban",
                minutes: 5,
                text: "Tedd a sült gombócokat a forró paradicsomszószba 4–5 percre, szórd meg kevés parmezánnal és friss bazsalikommal, majd tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "everyday-ginger-egg-fried-brown-rice",
      category: "everyday",
      image: "./images/everyday-egg-fried-brown-rice.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 18,
      prepMinutes: 6,
      defaultServings: 2,
      en: {
        title: "Wok-Tossed Ginger Egg Fried Brown Rice with Sweet Peas & Scallions",
        excerpt:
          "18-minute home-cooked chilled brown rice crisp-tossed with golden scrambled free-range eggs, diced carrots, green peas, fresh ginger, and tamari.",
        description: [
          "Day-old cooked brown rice has firmer resistant starch that toasts separately in a hot pan without clumping, lowering its glycemic impact while tasting wonderfully nutty.",
          "With three free-range eggs, sweet peas, finely diced carrot, and fresh ginger, it turns leftover rice into a wholesome eighteen-minute weeknight meal."
        ],
        highlights: ["18-Minute Weeknight", "Zero Food Waste", "Whole-Grain Rice"],
        ingredients: [
          { name: "Cooked chilled brown rice", qty: 300, unit: "g" },
          { name: "Free-range eggs, beaten", qty: 3, unit: "pcs" },
          { name: "Carrot, finely diced 5 mm", qty: 90, unit: "g" },
          { name: "Sweet green peas", qty: 100, unit: "g" },
          { name: "Spring onions, thinly sliced", qty: 3, unit: "pcs" },
          { name: "Fresh ginger & garlic, minced", qty: 1, unit: "tbsp" },
          { name: "Reduced-sodium tamari", qty: 1.5, unit: "tbsp" },
          { name: "Avocado oil + 0.5 tsp toasted sesame oil", qty: 2, unit: "tsp" }
        ],
        sections: [
          {
            title: "Fine Dicing",
            minutes: 6,
            steps: [
              {
                heading: "Dice carrot tiny & slice scallions",
                minutes: 6,
                text: "Cut the carrot into tiny pea-sized dice, slice spring onions separating whites and greens, and beat the eggs."
              }
            ]
          },
          {
            title: "High-Heat Wok Toss",
            minutes: 10,
            steps: [
              {
                heading: "Sauté carrot, peas & aromatics",
                minutes: 5,
                text: "Heat oil in a wide skillet over high heat; stir-fry diced carrot, peas, ginger, garlic, and white scallions for 4 to 5 minutes until crisp-tender."
              },
              {
                heading: "Scramble eggs & toast brown rice",
                minutes: 5,
                text: "Push vegetables aside, scramble beaten eggs into soft ribbons in 60 seconds, then toss vigorously with chilled brown rice and tamari for 4 minutes until steaming and lightly toasted."
              }
            ]
          },
          {
            title: "Scallion Finish",
            minutes: 2,
            steps: [
              {
                heading: "Fold in sesame oil & green scallions",
                minutes: 2,
                text: "Off the flame, toss with half a teaspoon toasted sesame oil and crisp green spring onion rings."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Gyömbéres-tojásos pirított barna rizs zöldborsóval és újhagymával",
        excerpt:
          "18 perc alatt elkészülő, magas hőn átpirított diós barna rizs szabadtartású tojással, apróra kockázott répával, zöldborsóval és friss gyömbérrel.",
        description: [
          "Az előző napról maradt, lehűtött főtt barna rizs rezisztens keményítőtartalma magasabb, a forró serpenyőben pedig összetapadás nélkül, szemenként pirul illatosra.",
          "Három tojással, zöldborsóval, sárgarépával és gyömbérrel pillanatok alatt teljes értékű, egészséges hétköznapi vacsora."
        ],
        highlights: ["18 perc alatt kész", "Maradékmentő kedvenc", "Teljes értékű barna rizs"],
        ingredients: [
          { name: "Főtt, lehűtött barna rizs", qty: 300, unit: "g" },
          { name: "Szabadtartású tojás, felverve", qty: 3, unit: "db" },
          { name: "Sárgarépa, apró 5 mm-es kockákban", qty: 90, unit: "g" },
          { name: "Zsenge zöldborsó", qty: 100, unit: "g" },
          { name: "Újhagyma, felkarikázva", qty: 3, unit: "szál" },
          { name: "Friss gyömbér és fokhagyma, aprítva", qty: 1, unit: "ek" },
          { name: "Csökkentett sótartalmú szójaszósz", qty: 1.5, unit: "ek" },
          { name: "Olaj + 0,5 tk pirított szezámolaj", qty: 2, unit: "tk" }
        ],
        sections: [
          {
            title: "Apró darabolás",
            minutes: 6,
            steps: [
              {
                heading: "Répa kockázása és hagyma karikázása",
                minutes: 6,
                text: "Vágd borsónyi apró kockákra a répát, karikázd fel az újhagymát, és verd fel a tojásokat."
              }
            ]
          },
          {
            title: "Magas hőfokú pirítás",
            minutes: 10,
            steps: [
              {
                heading: "A zöldségek előpirítása",
                minutes: 5,
                text: "Forró serpenyőben pirítsd roppanósra a répát, a borsót, a gyömbért, a fokhagymát és az újhagyma fehér részét 4–5 perc alatt."
              },
              {
                heading: "Tojássütés és a rizs átforgatása",
                minutes: 5,
                text: "Told félre a zöldségeket, süsd lágyra a tojást 1 perc alatt, majd forgasd össze magas lángon a barna rizzsel és a szójaszósszal 4 percig."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 2,
            steps: [
              {
                heading: "Szezámolaj és zöld újhagyma",
                minutes: 2,
                text: "A tűzről levéve csepegtesd meg pirított szezámolajjal, és szórd meg a friss zöld újhagymakarikákkal."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       NEW CATEGORY: DESSERTS (6 HEALTHY HOME-MADE DESSERTS)
       ====================================================================== */
    {
      id: "dessert-dark-cacao-chia-raspberry-mousse",
      category: "desserts",
      image: "./images/dessert-dark-cacao-mousse.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 15,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Velvety Raw Dark Cacao, Avocado & Chia Mousse with Raspberries",
        excerpt:
          "Truffle-smooth dark cacao mousse whipped from ripe avocado, almond milk, pure maple syrup, and vanilla, crowned with tart fresh raspberries.",
        description: [
          "Ripe avocado has a neutral buttery texture that vanishes completely behind unsweetened raw cacao powder and pure vanilla extract, creating a rich French-style chocolate pot without heavy cream, eggs, or refined sugar.",
          "Topped with fibre-rich ruby raspberries and cacao nibs, it satisfies deep chocolate cravings with magnesium and heart-healthy fats in fifteen minutes."
        ],
        highlights: ["No Refined Sugar", "Magnesium Cacao", "Dairy-Free & Vegan"],
        ingredients: [
          { name: "Ripe Hass avocado, pitted", qty: 1, unit: "pc" },
          { name: "Unsweetened dark cacao powder", qty: 3.5, unit: "tbsp" },
          { name: "Pure maple syrup or raw honey", qty: 2.5, unit: "tbsp" },
          { name: "Unsweetened almond milk", qty: 65, unit: "ml" },
          { name: "Chia seeds (finely ground or soaked)", qty: 1, unit: "tbsp" },
          { name: "Pure vanilla extract & pinch flaky sea salt", qty: 1, unit: "tsp" },
          { name: "Fresh tart raspberries", qty: 100, unit: "g" },
          { name: "Cacao nibs or shaved 85% dark chocolate", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Soaking Chia & Scooping Avocado",
            minutes: 5,
            steps: [
              {
                heading: "Hydrate chia in almond milk",
                minutes: 5,
                text: "Stir chia seeds into the almond milk for 4 to 5 minutes while scooping ripe avocado flesh into a high-speed blender."
              }
            ]
          },
          {
            title: "Whipping Velvety Cacao Mousse",
            minutes: 5,
            steps: [
              {
                heading: "Blend until glossy & truffle-smooth",
                minutes: 5,
                text: "Add dark cacao powder, maple syrup, vanilla, a tiny pinch of sea salt, and the chia-almond milk; blend for 2 full minutes, scraping the sides once, until completely silky."
              }
            ]
          },
          {
            title: "Quick Chill & Raspberry Crown",
            minutes: 5,
            steps: [
              {
                heading: "Spoon into ceramic cups & garnish",
                minutes: 5,
                text: "Spoon into two small ceramic bowls, chill 5 minutes to set firm, and crown with fresh raspberries and crunchy cacao nibs."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Bársonyos étcsokoládés-chia mousse friss málnával",
        excerpt:
          "Trüffelkrém-selymességű, finomított cukortól és tejszíntől mentes étcsokoládés mousse valódi kakaóból, avokádóból és chiamagból, friss málnával.",
        description: [
          "Az érett avokádó semleges, vajas krémessége teljesen eltűnik a cukrozatlan holland vagy nyers kakaópor és a valódi vanília mögött, így tejszín és kristálycukor nélkül születik sűrű csokoládéhab.",
          "Fanyar friss málnával és kakaóbabtörettel tizenöt perc alatt kész a magnéziumban gazdag, bűntudatmentes desszert."
        ],
        highlights: ["Finomított cukor nélkül", "Magnéziumdús kakaó", "Tejmentes és vegán"],
        ingredients: [
          { name: "Érett avokádó húsa", qty: 1, unit: "db" },
          { name: "Cukrozatlan sötét kakaópor", qty: 3.5, unit: "ek" },
          { name: "Juharszirup vagy akácméz", qty: 2.5, unit: "ek" },
          { name: "Cukrozatlan mandulaital", qty: 65, unit: "ml" },
          { name: "Chiamag", qty: 1, unit: "ek" },
          { name: "Valódi vaníliakivonat és apró csipet tengeri só", qty: 1, unit: "tk" },
          { name: "Friss málna", qty: 100, unit: "g" },
          { name: "85%-os étcsokoládé-forgács vagy kakaóbabtöret", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Előkészítés",
            minutes: 5,
            steps: [
              {
                heading: "A chia duzzasztása",
                minutes: 5,
                text: "Keverd a chiamagot a mandulaitalba 4–5 percre, közben kanalazd az érett avokádót turmixgépbe."
              }
            ]
          },
          {
            title: "Selymesre turmixolás",
            minutes: 5,
            steps: [
              {
                heading: "Krémesítés kakaóval és vaníliával",
                minutes: 5,
                text: "Add hozzá a kakaóport, a juharszirupot, a vaníliát, egy csipet sót és a chiás mandulatejet, majd turmixold 2 percig teljesen fényes, sima krémmé."
              }
            ]
          },
          {
            title: "Málnás tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Rövid hűtés és díszítés",
                minutes: 5,
                text: "Kanalazd kis kerámiakelyhekbe, hűtsd 5 percig, majd halmozz a tetejére friss málnát és étcsokoládé-forgácsot."
              }
            ]
          }
        ]
      }
    },

    {
      id: "dessert-baked-cinnamon-walnut-oat-apples",
      category: "desserts",
      image: "./images/dessert-baked-cinnamon-apples.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 35,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Warm Oven-Baked Apples Stuffed with Rolled Oats, Walnuts & Cinnamon",
        excerpt:
          "Whole orchard apples cored and filled with toasted walnuts, rolled oats, Ceylon cinnamon, and honey, served warm with natural Greek yoghurt.",
        description: [
          "All the cosy aroma of homemade apple crumble without butter-heavy pastry: whole apples hold their structure while baking soft inside, pectin-rich and naturally sweet.",
          "Stuffed with crunchy walnuts, whole rolled oats, and warming Ceylon cinnamon alongside cool plain Greek yoghurt, it is pure autumn-and-winter home comfort."
        ],
        highlights: ["Whole Orchard Fruit", "Oat Beta-Glucans", "Budget Comfort"],
        ingredients: [
          { name: "Firm tart-sweet apples (e.g. Boskoop or Pink Lady)", qty: 2, unit: "pcs" },
          { name: "Whole rolled oats", qty: 3, unit: "tbsp" },
          { name: "Walnuts, chopped", qty: 35, unit: "g" },
          { name: "Ceylon cinnamon & pinch ground cloves", qty: 1, unit: "tsp" },
          { name: "Raw honey", qty: 1, unit: "tbsp" },
          { name: "Cold-pressed coconut oil or olive oil", qty: 1, unit: "tsp" },
          { name: "Apple juice or water (for baking dish)", qty: 60, unit: "ml" },
          { name: "Thick natural Greek yoghurt (to serve)", qty: 80, unit: "g" }
        ],
        sections: [
          {
            title: "Coring Apples & Walnut-Oat Streusel",
            minutes: 10,
            steps: [
              {
                heading: "Core apples leaving base intact",
                minutes: 5,
                text: "Preheat oven to 190 °C. Scoop out the apple cores from the top using a melon baller or paring knife, leaving the bottom 1 cm sealed so juices stay inside."
              },
              {
                heading: "Mix walnut-cinnamon oat filling",
                minutes: 5,
                text: "Stir rolled oats, chopped walnuts, Ceylon cinnamon, honey, and 1 teaspoon coconut oil into a fragrant crumble and pack firmly into the apple cavities."
              }
            ]
          },
          {
            title: "Gentle Steam-Roasting",
            minutes: 23,
            steps: [
              {
                heading: "Bake with splash of juice in dish",
                minutes: 23,
                text: "Stand apples upright in a small baking dish, pour 60 ml water or apple juice around the base, and bake at 190 °C for 22 to 25 minutes until tender when pierced and golden on top."
              }
            ]
          },
          {
            title: "Serving Warm",
            minutes: 2,
            steps: [
              {
                heading: "Plate with cool Greek yoghurt",
                minutes: 2,
                text: "Lift warm baked apples into shallow bowls, spoon pan juices over the oat-walnut crown, and serve beside cool Greek yoghurt."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Fahéjas zabpehellyel és pirított dióval töltött sült alma",
        excerpt:
          "Egészben sült, illatos almák ropogós diós-fahéjas-mézes zabpehelytöltelékkel, tálaláskor hűs natúr görögjoghurttal.",
        description: [
          "Az almás pite minden otthonos, fahéjas illata vajas-cukros tészta nélkül: a sütőben puhára sült egész alma természetes pektinje és gyümölcscukra önmagában is krémes édességet ad.",
          "Dióval, teljes értékű zabpehellyel és kevés mézzel megtöltve, hűs natúr görögjoghurttal kínálva könnyű esti desszert."
        ],
        highlights: ["Valódi gyümölcsalap", "Zab béta-glükánok", "Pénztárcabarát"],
        ingredients: [
          { name: "Feszes húsú, savanykás alma", qty: 2, unit: "db" },
          { name: "Nagy szemű zabpehely", qty: 3, unit: "ek" },
          { name: "Dióbél, durvára vágva", qty: 35, unit: "g" },
          { name: "Ceyloni fahéj és csipet szegfűszeg", qty: 1, unit: "tk" },
          { name: "Termelői méz", qty: 1, unit: "ek" },
          { name: "Kókuszolaj", qty: 1, unit: "tk" },
          { name: "Víz vagy almalé a sütőtál aljára", qty: 60, unit: "ml" },
          { name: "Sűrű natúr görögjoghurt a tálaláshoz", qty: 80, unit: "g" }
        ],
        sections: [
          {
            title: "Az alma kivájása és a diós töltelék",
            minutes: 10,
            steps: [
              {
                heading: "Magház kiemelése",
                minutes: 5,
                text: "Melegítsd elő a sütőt 190 °C-ra. Vájd ki felülről az almák magházát úgy, hogy az aljuk zárt maradjon."
              },
              {
                heading: "A zabos-diós morzsa betöltése",
                minutes: 5,
                text: "Keverd össze a zabpelyhet, a diót, a fahéjat, a mézet és a kókuszolajat, majd töltsd szorosan az almák belsejébe."
              }
            ]
          },
          {
            title: "Sütőben sütés",
            minutes: 23,
            steps: [
              {
                heading: "Kíméletes sütés 23 percig",
                minutes: 23,
                text: "Állítsd az almákat kis sütőtálba, önts melléjük 60 ml vizet, és süsd 190 °C-on 22–25 percig, amíg az alma megpuhul, a diós teteje pedig megpirul."
              }
            ]
          },
          {
            title: "Meleg tálalás",
            minutes: 2,
            steps: [
              {
                heading: "Görögjoghurttal kínálva",
                minutes: 2,
                text: "Tálald melegen, egy kanál hűs natúr görögjoghurttal."
              }
            ]
          }
        ]
      }
    },

    {
      id: "dessert-lemon-vanilla-turo-berry-parfait",
      category: "desserts",
      image: "./images/dessert-turo-berry-parfait.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 15,
      prepMinutes: 12,
      defaultServings: 2,
      en: {
        title: "Light Hungarian Lemon-Vanilla Curd (Túró) Cream with Forest Berries",
        excerpt:
          "Airy whipped low-fat Hungarian farmer's curd perfumed with unwaxed lemon zest and vanilla bean, layered with warm crushed forest berries.",
        description: [
          "Hungarian krémtúró is an iconic childhood treat, yet store-bought cups are loaded with sugar. Whipping fresh low-fat farmer's curd (túró) with Greek yoghurt, real lemon zest, vanilla, and a touch of honey creates a cloud-light cream boasting 24 grams of protein per bowl.",
          "Layered with gently warmed blackberries, blueberries, and raspberries plus toasted almond flakes, it doubles effortlessly as dessert or nutritious afternoon snack."
        ],
        highlights: ["Hungarian Childhood Classic", "24g Protein Dessert", "15-Minute No-Bake"],
        ingredients: [
          { name: "Low-fat Hungarian farmer's curd (túró or quark)", qty: 250, unit: "g" },
          { name: "Thick Greek yoghurt", qty: 80, unit: "g" },
          { name: "Mixed forest berries (raspberries, blueberries, blackberries)", qty: 180, unit: "g" },
          { name: "Unwaxed lemon, finely grated zest + 1 tsp juice", qty: 1, unit: "pc" },
          { name: "Pure vanilla bean paste or extract", qty: 1, unit: "tsp" },
          { name: "Raw acacia honey", qty: 1.5, unit: "tbsp" },
          { name: "Toasted flaked almonds", qty: 2, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Whipping Lemon-Vanilla Túró Cream",
            minutes: 7,
            steps: [
              {
                heading: "Whip curd & yoghurt airy",
                minutes: 7,
                text: "Blend or whisk the farmer's curd with Greek yoghurt, grated lemon zest, vanilla, and acacia honey for 2 minutes until completely smooth and airy."
              }
            ]
          },
          {
            title: "Quick Berry Compote",
            minutes: 5,
            steps: [
              {
                heading: "Warm half the berries briefly",
                minutes: 5,
                text: "Warm half of the forest berries in a small pan with 1 teaspoon lemon juice for 3 minutes until ruby juices run, leaving the other half fresh and whole."
              }
            ]
          },
          {
            title: "Parfait Layering",
            minutes: 3,
            steps: [
              {
                heading: "Layer cream, ruby compote & almonds",
                minutes: 3,
                text: "Spoon the airy lemon-vanilla túró cream into bowls or glasses, swirl over the ruby berry compote, and top with fresh whole berries and toasted flaked almonds."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Könnyű citromos-vaníliás házi túrókrém erdei gyümölcsökkel",
        excerpt:
          "Habosra kevert, citromhéjas-vaníliás házi krémtúró finomított cukor nélkül, langyos erdei gyümölcsraguval és pirított mandulával.",
        description: [
          "A gyerekkori krémtúró házi, tiszta változata: a félzsíros vagy sovány rögös túrót sűrű görögjoghurttal, valódi vaníliával, reszelt biocitromhéjjal és kevés akácmézzel keverjük habkönnyűre — adagonként 24 gramm fehérjével.",
          "Fanyar erdei gyümölcsökkel és pirított szeletelt mandulával rétegezve negyedóra alatt kész a frissítő desszert."
        ],
        highlights: ["Magyar kedvenc tisztán", "24 g fehérje / adag", "15 perc, sütés nélkül"],
        ingredients: [
          { name: "Sovány vagy félzsíros túró", qty: 250, unit: "g" },
          { name: "Sűrű görögjoghurt", qty: 80, unit: "g" },
          { name: "Vegyes erdei gyümölcs (málna, áfonya, szeder)", qty: 180, unit: "g" },
          { name: "Kezeletlen citrom reszelt héja + 1 tk leve", qty: 1, unit: "db" },
          { name: "Valódi vaníliakivonat", qty: 1, unit: "tk" },
          { name: "Akácméz", qty: 1.5, unit: "ek" },
          { name: "Pirított szeletelt mandula", qty: 2, unit: "ek" }
        ],
        sections: [
          {
            title: "A túrókrém habosítása",
            minutes: 7,
            steps: [
              {
                heading: "Selymesre keverés",
                minutes: 7,
                text: "Botmixerrel vagy kézi habverővel dolgozd teljesen sima, levegős krémmé a túrót a görögjoghurttal, a citromhéjjal, a vaníliával és a mézzel."
              }
            ]
          },
          {
            title: "Gyors gyümölcsragu",
            minutes: 5,
            steps: [
              {
                heading: "A gyümölcsök felének átmelegítése",
                minutes: 5,
                text: "Az erdei gyümölcsök felét kis lábasban, 1 teáskanál citromlével melegítsd 3 percig, amíg rubinszínű szaftot enged; a másik felét hagyd nyersen."
              }
            ]
          },
          {
            title: "Rétegezés",
            minutes: 3,
            steps: [
              {
                heading: "Tálalás pirított mandulával",
                minutes: 3,
                text: "Kanalazd a habos túrókrémet tálkákba, csorgasd rá a gyümölcsragut, végül díszítsd a friss gyümölcsökkel és pirított mandulával."
              }
            ]
          }
        ]
      }
    },

    {
      id: "dessert-honey-banana-walnut-oat-loaf",
      category: "desserts",
      image: "./images/dessert-banana-walnut-loaf.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 50,
      prepMinutes: 10,
      defaultServings: 8,
      en: {
        title: "Honey-Kissed Ripe Banana, Toasted Walnut & Whole-Oat Loaf",
        excerpt:
          "Moist, tender home-baked banana bread milled entirely from whole rolled oats, speckled ripe bananas, Greek yoghurt, walnuts, and cinnamon.",
        description: [
          "Freckled overripe bananas bring abundant natural sweetness and moisture, allowing us to bake a tender golden loaf using 100% whole-grain oat flour with zero white flour, zero butter, and zero refined sugar.",
          "Studded with toasted walnut pieces and warm cinnamon, thick slices keep moist for days and freeze beautifully."
        ],
        highlights: ["100% Whole-Oat Flour", "Zero White Sugar", "Heart-Healthy Walnuts"],
        ingredients: [
          { name: "Very ripe spotted bananas, mashed (+ 1 halved on top)", qty: 3, unit: "pcs" },
          { name: "Whole oat flour (or blended rolled oats)", qty: 210, unit: "g" },
          { name: "Free-range eggs", qty: 2, unit: "pcs" },
          { name: "Natural Greek yoghurt", qty: 80, unit: "g" },
          { name: "Raw honey or maple syrup", qty: 2.5, unit: "tbsp" },
          { name: "Extra virgin olive oil or melted coconut oil", qty: 2, unit: "tbsp" },
          { name: "Walnuts, roughly chopped", qty: 65, unit: "g" },
          { name: "Baking soda (1 tsp) & Ceylon cinnamon (1.5 tsp)", qty: 2.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Mashing Bananas & Folding Oat Batter",
            minutes: 10,
            steps: [
              {
                heading: "Whisk wet ingredients",
                minutes: 5,
                text: "Preheat oven to 175 °C and line a small loaf tin with parchment. Mash 3 ripe bananas smooth and whisk with eggs, Greek yoghurt, honey, and olive oil."
              },
              {
                heading: "Fold in whole-oat flour & walnuts",
                minutes: 5,
                text: "Fold in oat flour, baking soda, cinnamon, a pinch of salt, and chopped walnuts just until combined; pour into the tin."
              }
            ]
          },
          {
            title: "Golden Loaf Bake",
            minutes: 35,
            steps: [
              {
                heading: "Bake at 175 °C until skewer emerges clean",
                minutes: 35,
                text: "Bake on the centre rack for 34 to 36 minutes until domed, fragrant, and golden-brown."
              }
            ]
          },
          {
            title: "Cooling & Slicing",
            minutes: 5,
            steps: [
              {
                heading: "Rest in tin before slicing",
                minutes: 5,
                text: "Let cool 5 minutes in the tin, lift onto a wire rack so steam settles cleanly, and slice thick warm pieces."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Mézes-banános, pirított diós zabkenyér hozzáadott cukor nélkül",
        excerpt:
          "100% teljes értékű zabpehelylisztből, pettyes érett banánból, görögjoghurtból, fahéjból és pirított dióból sült szaftos házi banánkenyér.",
        description: [
          "A pöttyösre érett banán természetes gyümölcsédessége és szaftossága lehetővé teszi, hogy fehér liszt, vaj és kristálycukor nélkül, tiszta zablisztből süssünk puha, aranybarna süteményt.",
          "Pirított diódarabokkal gazdagítva napokig puha marad, reggelire vagy délutáni kávé mellé egyaránt tökéletes."
        ],
        highlights: ["100% zabpehelyliszt", "Finomított cukor nélkül", "Dióval gazdagítva"],
        ingredients: [
          { name: "Nagyon érett banán, pépesítve", qty: 3, unit: "db" },
          { name: "Zabpehelyliszt (vagy finomra őrölt zabpehely)", qty: 210, unit: "g" },
          { name: "Szabadtartású tojás", qty: 2, unit: "db" },
          { name: "Natúr görögjoghurt", qty: 80, unit: "g" },
          { name: "Termelői méz", qty: 2.5, unit: "ek" },
          { name: "Olíva- vagy olvasztott kókuszolaj", qty: 2, unit: "ek" },
          { name: "Dióbél, durvára vágva", qty: 65, unit: "g" },
          { name: "Szódabikarbóna (1 tk) és ceyloni fahéj (1,5 tk)", qty: 2.5, unit: "tk" }
        ],
        sections: [
          {
            title: "A tészta gyors összeállítása",
            minutes: 10,
            steps: [
              {
                heading: "Nedves hozzávalók kikeverése",
                minutes: 5,
                text: "Melegítsd elő a sütőt 175 °C-ra, és bélelj ki sütőpapírral egy gyümölcskenyérformát. Törd pépesre a banánt, majd keverd el a tojásokkal, görögjoghurttal, mézzel és olajjal."
              },
              {
                heading: "Zabliszt és dió beleforgatása",
                minutes: 5,
                text: "Forgasd bele a zablisztet, a szódabikarbónát, a fahéjat, egy csipet sót és a diót, majd simítsd a formába."
              }
            ]
          },
          {
            title: "Sütés",
            minutes: 35,
            steps: [
              {
                heading: "Aranybarnára sütés tűpróbáig",
                minutes: 35,
                text: "Süsd 175 °C-on 34–36 percig, amíg magasra emelkedik és illatos aranybarna lesz."
              }
            ]
          },
          {
            title: "Pihentetés és szeletelés",
            minutes: 5,
            steps: [
              {
                heading: "Rácson hűtés és szeletelés",
                minutes: 5,
                text: "Pihentesd 5 percig, majd emeld rácsra, és langyosan vastag szeletekre vágva kínáld."
              }
            ]
          }
        ]
      }
    },

    {
      id: "dessert-mediterranean-almond-orange-cake",
      category: "desserts",
      image: "./images/dessert-almond-orange-cake.jpg",
      complexity: 3,
      price: 2,
      totalMinutes: 52,
      prepMinutes: 12,
      defaultServings: 8,
      en: {
        title: "Mediterranean Almond Meal, Whole Orange & Olive Oil Cake",
        excerpt:
          "Flourless Spanish-inspired almond meal cake perfumed with fresh orange zest, freshly squeezed orange juice, fruity olive oil, and flaked almonds.",
        description: [
          "Inspired by Sephardic and Andalusian orchard baking, finely ground blanched almonds replace wheat flour entirely — yielding a naturally gluten-free, vitamin-E-rich crumb with low glycemic impact.",
          "Fruity extra virgin olive oil and fresh orange juice keep every slice moist and sunlit with delicate citrus fragrance."
        ],
        highlights: ["Naturally Flourless & Gluten-Free", "Vitamin E Almonds", "Olive-Oil Moist Crumb"],
        ingredients: [
          { name: "Finely ground almond meal (almond flour)", qty: 200, unit: "g" },
          { name: "Free-range eggs (separated or whipped whole)", qty: 3, unit: "pcs" },
          { name: "Unwaxed sweet orange (finely zested + 70 ml juice)", qty: 1, unit: "pc" },
          { name: "Raw honey or pure maple syrup", qty: 3.5, unit: "tbsp" },
          { name: "Mild fruity extra virgin olive oil", qty: 3, unit: "tbsp" },
          { name: "Baking powder (gluten-free)", qty: 1, unit: "tsp" },
          { name: "Cardamom or vanilla pinch", qty: 0.5, unit: "tsp" },
          { name: "Flaked almonds (for top crust)", qty: 2, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Whipping Eggs, Honey & Citrus",
            minutes: 12,
            steps: [
              {
                heading: "Whip eggs & honey pale and airy",
                minutes: 7,
                text: "Preheat oven to 170 °C and line a 20 cm round tin. Whisk eggs with honey and finely grated orange zest for 3 to 4 minutes until pale, frothy, and doubled in volume."
              },
              {
                heading: "Fold in olive oil, orange juice & almond meal",
                minutes: 5,
                text: "Stream in olive oil and fresh orange juice, gently fold in almond meal, baking powder, and cardamom, pour into the tin, and scatter flaked almonds on top."
              }
            ]
          },
          {
            title: "Gentle Oven Bake",
            minutes: 35,
            steps: [
              {
                heading: "Bake until golden & springy",
                minutes: 35,
                text: "Bake at 170 °C for 33 to 35 minutes until golden-amber and a skewer comes out clean."
              }
            ]
          },
          {
            title: "Cooling & Serving",
            minutes: 5,
            steps: [
              {
                heading: "Cool slightly & cut slender wedges",
                minutes: 5,
                text: "Allow the delicate almond crumb to settle for 5 minutes before unmoulding and slicing into sunlit wedges."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Mediterrán mandulalisztes, narancsos-olívaolajos sütemény",
        excerpt:
          "Lisztmentes, mandulalisztből, friss narancshéjból, narancsléből és lágy extra szűz olívaolajból sült szaftos, gluténmentes sütemény.",
        description: [
          "Az andalúz sütemények világát idéző receptben a búzalisztet teljes egészében finomra őrölt mandula váltja ki, így természetesen gluténmentes, E-vitaminban gazdag és alacsony glikémiás terhelésű édességet kapunk.",
          "A gyümölcsös olívaolaj és a frissen facsart narancslé szaftos, napsütötte citrusillatot zár minden szeletbe."
        ],
        highlights: ["Liszt- és gluténmentes", "E-vitaminban gazdag mandula", "Olívaolajjal szaftos"],
        ingredients: [
          { name: "Finom mandulaliszt (őrölt blansírozott mandula)", qty: 200, unit: "g" },
          { name: "Szabadtartású tojás", qty: 3, unit: "db" },
          { name: "Kezeletlen édes narancs reszelt héja és 70 ml leve", qty: 1, unit: "db" },
          { name: "Akácméz vagy juharszirup", qty: 3.5, unit: "ek" },
          { name: "Lágy, gyümölcsös extra szűz olívaolaj", qty: 3, unit: "ek" },
          { name: "Sütőpor", qty: 1, unit: "tk" },
          { name: "Vanília vagy csipet kardamom", qty: 0.5, unit: "tk" },
          { name: "Szeletelt mandula a tetejére", qty: 2, unit: "ek" }
        ],
        sections: [
          {
            title: "Tojások habosítása és bekeverés",
            minutes: 12,
            steps: [
              {
                heading: "Habosra keverés narancshéjjal",
                minutes: 7,
                text: "Melegítsd elő a sütőt 170 °C-ra, és bélelj ki egy 20 cm-es kerek tortaformát. Verd habosra a tojásokat a mézzel és a narancshéjjal 3–4 perc alatt."
              },
              {
                heading: "Mandulaliszt és olívaolaj beleforgatása",
                minutes: 5,
                text: "Csurgasd hozzá az olívaolajat és a narancslevet, forgasd bele a mandulalisztet és a sütőport, simítsd a formába, és szórd meg szeletelt mandulával."
              }
            ]
          },
          {
            title: "Kíméletes sütés",
            minutes: 35,
            steps: [
              {
                heading: "Sütés aranybarnára",
                minutes: 35,
                text: "Süsd 170 °C-on 33–35 percig tűpróbáig."
              }
            ]
          },
          {
            title: "Pihentetés és szeletelés",
            minutes: 5,
            steps: [
              {
                heading: "Cikkekre vágás",
                minutes: 5,
                text: "Pihentesd 5 percig, hogy a mandulás morzsa szépen megszilárduljon, majd vágd elegáns szeletekre."
              }
            ]
          }
        ]
      }
    },

    {
      id: "dessert-honey-cardamom-roasted-plums-yogurt",
      category: "desserts",
      image: "./images/dessert-roasted-plums-yogurt.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 28,
      prepMinutes: 6,
      defaultServings: 2,
      en: {
        title: "Honey-Cardamom Roasted Plums over Thick Greek Yoghurt & Pistachios",
        excerpt:
          "Ruby-juiced halved plums roasted with aromatic cardamom and orange peel, spooned warm over cool thick Greek yoghurt and green pistachios.",
        description: [
          "Roasting halved purple plums for twenty minutes releases a jewel-toned natural syrup packed with polyphenols while concentrating their sweet-tart depth.",
          "Spooned warm over cold, protein-rich strained Greek yoghurt and scattered with crushed raw green pistachios, the hot-and-cold contrast feels effortlessly refined."
        ],
        highlights: ["Warm & Cool Contrast", "Polyphenol Stone Fruit", "Refined-Sugar-Free"],
        ingredients: [
          { name: "Ripe purple plums, halved & pitted", qty: 6, unit: "pcs" },
          { name: "Thick strained Greek yoghurt (chilled)", qty: 200, unit: "g" },
          { name: "Shelled unsalted green pistachios, crushed", qty: 25, unit: "g" },
          { name: "Raw honey", qty: 1, unit: "tbsp" },
          { name: "Fresh orange juice & strip of peel", qty: 2, unit: "tbsp" },
          { name: "Ground green cardamom & cinnamon pinch", qty: 0.5, unit: "tsp" },
          { name: "Pure vanilla extract", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Halving Plums & Spice Toss",
            minutes: 6,
            steps: [
              {
                heading: "Halve plums & drizzle honey-cardamom",
                minutes: 6,
                text: "Preheat oven to 200 °C. Arrange halved plums cut-side up snugly in a small ceramic dish and drizzle with orange juice, honey, cardamom, and vanilla."
              }
            ]
          },
          {
            title: "Oven Roasting into Ruby Syrup",
            minutes: 19,
            steps: [
              {
                heading: "Roast until tender & syrupy",
                minutes: 19,
                text: "Roast at 200 °C for 18 to 20 minutes until plums soften without collapsing and bubble in ruby juice."
              }
            ]
          },
          {
            title: "Chilled Yoghurt & Pistachio Plating",
            minutes: 3,
            steps: [
              {
                heading: "Spoon warm plums over cold yoghurt",
                minutes: 3,
                text: "Swirl chilled Greek yoghurt into bowls, nestle warm roasted plums and ruby pan juices on top, and scatter bright green pistachios."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Mézes-kardamomos sült szilva sűrű görögjoghurton, pisztáciával",
        excerpt:
          "Rubinszínű szaftot engedő, kardamommal és naranccsal sült meleg szilvafelek hűs, sűrű görögjoghurton, ropogós zöld pisztáciával.",
        description: [
          "A sütőben megsütött félbevágott kék szilva húsz perc alatt természetes, polifenolokban gazdag rubinszirupot enged, miközben édes-fanyar íze elmélyül.",
          "Hideg, krémes görögjoghurtra kanalazva és sótlan zöld pisztáciával megszórva a hideg-meleg kontraszt igazi éttermi könnyedséget ad."
        ],
        highlights: ["Hideg-meleg kontraszt", "Antioxidáns gyümölcs", "Finomított cukor nélkül"],
        ingredients: [
          { name: "Érett kék szilva, félbevágva és kimagozva", qty: 6, unit: "db" },
          { name: "Behűtött, sűrű görögjoghurt", qty: 200, unit: "g" },
          { name: "Pucolt, sótlan zöld pisztácia, durvára törve", qty: 25, unit: "g" },
          { name: "Termelői méz", qty: 1, unit: "ek" },
          { name: "Friss narancslé és vékony narancshéj", qty: 2, unit: "ek" },
          { name: "Őrölt kardamom és csipet fahéj", qty: 0.5, unit: "tk" },
          { name: "Valódi vaníliakivonat", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "A szilva előkészítése",
            minutes: 6,
            steps: [
              {
                heading: "Felezés és fűszerezés",
                minutes: 6,
                text: "Melegítsd elő a sütőt 200 °C-ra. Rendezd a felezett szilvákat vágott felükkel felfelé kis kerámiatálba, és locsold meg narancslével, mézzel, kardamommal és vaníliával."
              }
            ]
          },
          {
            title: "Sütés rubinszaftosra",
            minutes: 19,
            steps: [
              {
                heading: "Sütés 19 perc alatt",
                minutes: 19,
                text: "Süsd 200 °C-on 18–20 percig, amíg a szilvák megpuhulnak és sűrű bíborszínű szaftot engednek."
              }
            ]
          },
          {
            title: "Tálalás pisztáciával",
            minutes: 3,
            steps: [
              {
                heading: "Rétegezés hideg görögjoghurtra",
                minutes: 3,
                text: "Simítsd tálkákba a hideg görögjoghurtot, kanalazd rá a meleg sült szilvát a szaftjával együtt, és szórd meg zöld pisztáciával."
              }
            ]
          }
        ]
      }
    }
  ];

  window.LEVIS_KITCHEN_DATA.recipes = window.LEVIS_KITCHEN_DATA.recipes.concat(extra);
})();
