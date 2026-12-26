/* ==========================================================================
   Levi's kitchen — Recipe Collection Part 5 (17 Recipes)
   +6 Vegan · +4 Easy Chicken (incl. Chicken & Rice) · +4 Simple Pastas
   +1 Egg (Ham & Eggs) · +2 Easy Wraps with Crispy Oven French Fries
   ========================================================================== */

(function () {
  var extra = [
    /* ======================================================================
       VEGAN (+6)
       ====================================================================== */
    {
      id: "vegan-coconut-chickpea-sweet-potato-curry",
      category: "vegan",
      image: "./images/vegan-chickpea-sweet-potato-curry.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 32,
      prepMinutes: 10,
      defaultServings: 3,
      en: {
        title: "Creamy Coconut Chickpea, Sweet Potato & Baby Spinach Curry",
        excerpt:
          "Velvety light coconut milk simmered with tender sweet potato cubes, protein-rich chickpeas, fresh ginger, turmeric, and wilted baby spinach.",
        description: [
          "Built entirely from whole plant ingredients, this golden curry pairs slow-digesting beta-carotene-rich sweet potatoes with hearty chickpeas for sustained energy and generous dietary fibre. Light coconut milk lends gentle creaminess without feeling heavy.",
          "Blooming freshly grated ginger, garlic, ground turmeric, and garam masala before adding crushed tomatoes builds deep warmth in just over half an hour. Stirring in baby spinach and fresh lime juice right off the heat preserves vibrant colour and iron absorption."
        ],
        highlights: ["100% Vegan", "High Plant Fibre", "Anti-Inflammatory Spices"],
        ingredients: [
          { name: "Orange sweet potato, peeled and cubed 1.5 cm", qty: 350, unit: "g" },
          { name: "Cooked chickpeas, drained and rinsed", qty: 260, unit: "g" },
          { name: "Light coconut milk", qty: 250, unit: "ml" },
          { name: "Crushed tomatoes (no added sugar)", qty: 200, unit: "g" },
          { name: "Fresh baby spinach", qty: 100, unit: "g" },
          { name: "Yellow onion, finely diced", qty: 1, unit: "pcs" },
          { name: "Fresh ginger, grated", qty: 1, unit: "tbsp" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Curry powder & ground turmeric", qty: 2, unit: "tsp" },
          { name: "Olive oil & fresh lime juice", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Aromatic Base & Vegetable Prep",
            minutes: 10,
            steps: [
              {
                heading: "Dice sweet potato and aromatics",
                minutes: 6,
                text: "Peel and cut the sweet potato into bite-sized 1.5 cm cubes so they cook evenly. Finely dice the yellow onion, mince the garlic, and grate the fresh ginger."
              },
              {
                heading: "Bloom spices with onion",
                minutes: 4,
                text: "Warm half a tablespoon of olive oil in a deep pot over medium heat. Sauté the onion for 3 minutes until translucent, then stir in garlic, ginger, curry powder, and turmeric for 1 minute until fragrant."
              }
            ]
          },
          {
            title: "Simmering the Sweet Potato & Chickpeas",
            minutes: 18,
            steps: [
              {
                heading: "Simmer sweet potatoes in coconut-tomato broth",
                minutes: 14,
                text: "Add the sweet potato cubes, drained chickpeas, crushed tomatoes, light coconut milk, and a pinch of sea salt. Bring to a gentle simmer, cover partially, and cook for 14 minutes until the sweet potato is fork-tender."
              },
              {
                heading: "Uncover to thicken sauce",
                minutes: 4,
                text: "Remove the lid and simmer gently for 4 minutes, stirring occasionally so the curry thickens into a glossy coat around the chickpeas."
              }
            ]
          },
          {
            title: "Spinach Fold & Citrus Finish",
            minutes: 4,
            steps: [
              {
                heading: "Wilt spinach and brighten with lime",
                minutes: 4,
                text: "Take the pot off the heat, fold in the washed baby spinach until wilted in the residual warmth, squeeze in fresh lime juice, and ladle into warm bowls."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Krémes kókusztejes csicseriborsó-édesburgonya curry bébispenóttal",
        excerpt:
          "Selymes könnyű kókusztejben főtt puha édesburgonya-kockák és fehérjedús csicseriborsó friss gyömbérrel, kurkumával és zsenge bébispenóttal.",
        description: [
          "Ez a 100%-ban növényi alapú, aranyló curry a béta-karotinban gazdag édesburgonyát fehérjedús csicseriborsóval párosítja, így hosszan tartó teltségérzetet és bőséges rostot biztosít. A könnyű kókusztej elnehezítés nélkül ad krémes állagot.",
          "A frissen reszelt gyömbér, fokhagyma és kurkuma rövid pirítása fél óra alatt is mély, melengető ízvilágot épít. A tűzről levéve beleforgatott bébispenót és friss lime-lé megőrzi az élénk színeket és segíti a vas felszívódását."
        ],
        highlights: ["100% Vegán", "Magas rosttartalom", "Gyulladáscsökkentő fűszerek"],
        ingredients: [
          { name: "Édesburgonya, meghámozva, 1,5 cm-es kockákra vágva", qty: 350, unit: "g" },
          { name: "Főtt csicseriborsó, lecsepegtetve", qty: 260, unit: "g" },
          { name: "Könnyű (light) kókusztej", qty: 250, unit: "ml" },
          { name: "Darabolt paradicsomkonzerv (cukormentes)", qty: 200, unit: "g" },
          { name: "Friss bébispenót", qty: 100, unit: "g" },
          { name: "Vöröshagyma, finomra aprítva", qty: 1, unit: "db" },
          { name: "Friss gyömbér, reszelve", qty: 1, unit: "ek" },
          { name: "Fokhagymagerezd, zúzva", qty: 2, unit: "gerezd" },
          { name: "Curry fűszerkeverék és őrölt kurkuma", qty: 2, unit: "tk" },
          { name: "Olívaolaj és friss lime-lé", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Előkészítés és fűszerek pirítása",
            minutes: 10,
            steps: [
              {
                heading: "Édesburgonya és hagymafélék aprítása",
                minutes: 6,
                text: "Hámozd meg és vágd egyenletes, 1,5 cm-es kockákra az édesburgonyát. Aprítsd finomra a vöröshagymát, zúzd össze a fokhagymát, és reszeld le a gyömbért."
              },
              {
                heading: "Hagyma és fűszerek illatosítása",
                minutes: 4,
                text: "Melegíts fel fél evőkanál olívaolajat egy lábasban közepes lángon. Párold üvegesre a hagymát 3 perc alatt, majd forgasd hozzá a fokhagymát, gyömbért, curryport és kurkumát 1 percig."
              }
            ]
          },
          {
            title: "Főzés kókusztejes-paradicsomos mártásban",
            minutes: 18,
            steps: [
              {
                heading: "Édesburgonya és csicseriborsó puhítása",
                minutes: 14,
                text: "Add hozzá az édesburgonyát, a csicseriborsót, a paradicsomot, a kókusztejet és egy csipet tengeri sót. Félig lefedve, gyöngyözve főzd 14 percig, amíg az édesburgonya megpuhul."
              },
              {
                heading: "Mártás besűrítése",
                minutes: 4,
                text: "Vedd le a fedőt, és főzd további 4 percig időnként megkeverve, hogy a mártás krémesen bevonja a zöldségeket."
              }
            ]
          },
          {
            title: "Spenót és friss lime hozzáadása",
            minutes: 4,
            steps: [
              {
                heading: "Spenót fonnyasztása és tálalás",
                minutes: 4,
                text: "Húzd le a lábast a tűzről, forgasd bele a megmosott bébispenótot, amíg a maradék hőtől összeesik, facsard rá a friss lime levét, és tálald meleg tálkákban."
              }
            ]
          }
        ]
      }
    },

    {
      id: "vegan-roasted-cauliflower-lentil-tahini-bowl",
      category: "vegan",
      image: "./images/vegan-cauliflower-lentil-tahini.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 35,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Spiced Roasted Cauliflower, Beluga Lentil & Lemon-Tahini Bowl",
        excerpt:
          "Caramelized cumin-roasted cauliflower florets over earthy black lentils, baby arugula, ruby pomegranate seeds, and a silky lemon-garlic tahini drizzle.",
        description: [
          "High-heat roasting turns humble cauliflower florets nutty and crisp around the edges. Paired with firm French or beluga lentils, this vegan bowl delivers nearly 22 grams of clean plant protein and abundant iron per serving.",
          "Whisking sesame tahini with fresh lemon juice and cold water creates a bright, dairy-free cream dressing that ties the warm spiced florets and peppery fresh greens together."
        ],
        highlights: ["100% Vegan", "Iron & Folate Rich", "Dairy-Free Tahini Cream"],
        ingredients: [
          { name: "Cauliflower head, cut into medium florets", qty: 450, unit: "g" },
          { name: "Dry beluga or green lentils, rinsed", qty: 140, unit: "g" },
          { name: "Fresh arugula or mixed baby greens", qty: 70, unit: "g" },
          { name: "Sesame tahini paste", qty: 2, unit: "tbsp" },
          { name: "Fresh lemon juice", qty: 2, unit: "tbsp" },
          { name: "Pomegranate arils or toasted pumpkin seeds", qty: 2, unit: "tbsp" },
          { name: "Extra-virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Ground cumin & smoked paprika", qty: 1.5, unit: "tsp" },
          { name: "Sea salt & cracked black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Cauliflower Prep & Lentil Start",
            minutes: 10,
            steps: [
              {
                heading: "Toss cauliflower with spices",
                minutes: 6,
                text: "Preheat the oven to 215 °C (420 °F). Cut the cauliflower into bite-sized florets and toss on a lined tray with olive oil, cumin, smoked paprika, and sea salt."
              },
              {
                heading: "Start simmering the lentils",
                minutes: 4,
                text: "Place rinsed lentils in a small saucepan with 450 ml of water and bring to a gentle boil, then lower the heat to a quiet simmer."
              }
            ]
          },
          {
            title: "Oven Roasting & Tahini Dressing",
            minutes: 20,
            steps: [
              {
                heading: "Roast cauliflower until charred at the edges",
                minutes: 16,
                text: "Roast the cauliflower for 20 minutes total, flipping halfway, while the lentils finish simmering until tender yet intact (drain any excess water at minute 18)."
              },
              {
                heading: "Whisk silky lemon tahini",
                minutes: 4,
                text: "Whisk tahini, lemon juice, a pinch of salt, and 2 tablespoons of cold water in a small bowl until smooth, pale, and pourable."
              }
            ]
          },
          {
            title: "Bowl Assembly",
            minutes: 5,
            steps: [
              {
                heading: "Layer lentils, greens, cauliflower, and dressing",
                minutes: 5,
                text: "Spoon the warm lentils into wide bowls, tuck fresh arugula alongside, pile on the hot roasted cauliflower, drizzle generously with lemon tahini, and scatter pomegranate seeds on top."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Fűszeres sült karfiol, fekete lencse és citromos-tahinis vegán tál",
        excerpt:
          "Karamellizált, római köményes sült karfiolrózsák pergő beluga lencsén, friss rukkolával, gránátalmával és selymes citromos tahiniöntettel.",
        description: [
          "A magas hőfokon történő sütés diós ízűvé és a szélein ropogóssá varázsolja a karfiolrózsákat. A formáját szépen megtartó fekete vagy zöld lencsével párosítva ez a vegán tál adagonként bőséges növényi fehérjét és vasat kínál.",
          "A szezámmagból készült tahini friss citromlével és kevés hideg vízzel kikeverve tejmentesen is selymes, krémes öntetet ad, amely tökéletesen összefogja a meleg fűszeres zöldséget és a borsos rukkolát."
        ],
        highlights: ["100% Vegán", "Vasban és folsavban gazdag", "Tejmentes tahinikrém"],
        ingredients: [
          { name: "Karfiol, közepes rózsákra szedve", qty: 450, unit: "g" },
          { name: "Száraz beluga vagy zöld lencse, átmosva", qty: 140, unit: "g" },
          { name: "Friss rukkola vagy bébilevelek", qty: 70, unit: "g" },
          { name: "Szezámkrém (tahini)", qty: 2, unit: "ek" },
          { name: "Frissen facsart citromlé", qty: 2, unit: "ek" },
          { name: "Gránátalmamag vagy pirított tökmag", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Őrölt római kömény és füstölt paprika", qty: 1.5, unit: "tk" },
          { name: "Tengeri só és frissen őrölt bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Karfiol befűszerezése és lencse feltevése",
            minutes: 10,
            steps: [
              {
                heading: "Karfiolrózsák forgatása fűszerekkel",
                minutes: 6,
                text: "Melegítsd elő a sütőt 215 °C-ra. Szedd falatnyi rózsákra a karfiolt, és sütőpapíros tepsin forgasd össze az olívaolajjal, római köménnyel, füstölt paprikával és sóval."
              },
              {
                heading: "Lencse főzésének indítása",
                minutes: 4,
                text: "Tedd az átmosott lencsét egy kis lábasba 450 ml vízzel, forrald fel, majd vedd takarékra a lángot."
              }
            ]
          },
          {
            title: "Sütés és citromos tahiniöntet",
            minutes: 20,
            steps: [
              {
                heading: "Karfiol pirítása és lencse puhítása",
                minutes: 16,
                text: "Süsd a karfiolt összesen 20 percig félidőben átforgatva, miközben a lencse pergőre puhul (a felesleges vizet szűrd le a 18. percben)."
              },
              {
                heading: "Selymes citromos tahini kikeverése",
                minutes: 4,
                text: "Keverd simára és folyósra egy kis tálban a tahinit a citromlével, egy csipet sóval és 2 evőkanál hideg vízzel."
              }
            ]
          },
          {
            title: "Tál összeállítása",
            minutes: 5,
            steps: [
              {
                heading: "Rétegezés és tálalás",
                minutes: 5,
                text: "Kanalazd a meleg lencsét mélytányérokba, rendezd mellé a friss rukkolát, halmozd rá a forró sült karfiolt, locsold meg a tahiniöntettel, és szórd meg gránátalmával."
              }
            ]
          }
        ]
      }
    },

    {
      id: "vegan-mushroom-walnut-lentil-bolognese",
      category: "vegan",
      image: "./images/vegan-mushroom-walnut-bolognese.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 30,
      prepMinutes: 10,
      defaultServings: 3,
      en: {
        title: "Rich Forest Mushroom & Toasted Walnut Vegan Bolognese",
        excerpt:
          "Finely chopped brown mushrooms, toasted walnuts, and red lentils slow-simmered in herb-infused passata and tossed with whole-wheat spaghetti.",
        description: [
          "Finely chopping cremini mushrooms and toasted walnuts replicates the hearty, savoury bite of a traditional ragù while adding plant-based omega-3 fatty acids, B vitamins, and antioxidants without saturated animal fat.",
          "Simmered briefly with red split lentils, carrot soffritto, rosemary, and tomato passata, the sauce clings richly to whole-wheat spaghetti for a deeply comforting 30-minute plant-based dinner."
        ],
        highlights: ["100% Vegan", "Omega-3 Walnuts", "Whole-Grain Pasta"],
        ingredients: [
          { name: "Whole-wheat spaghetti", qty: 240, unit: "g" },
          { name: "Brown cremini mushrooms, finely chopped", qty: 300, unit: "g" },
          { name: "Raw walnut halves, finely chopped", qty: 75, unit: "g" },
          { name: "Cooked brown or red lentils", qty: 150, unit: "g" },
          { name: "Italian tomato passata", qty: 400, unit: "g" },
          { name: "Carrot & celery stalk, finely diced", qty: 120, unit: "g" },
          { name: "Yellow onion, finely diced", qty: 1, unit: "pcs" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Fresh basil & dried oregano", qty: 1, unit: "tbsp" },
          { name: "Extra-virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Soffritto & Mushroom-Walnut Mince",
            minutes: 10,
            steps: [
              {
                heading: "Finely chop vegetables, mushrooms, and walnuts",
                minutes: 6,
                text: "Finely dice the onion, carrot, and celery. Chop the brown mushrooms and walnuts into small, even crumble-sized pieces (or pulse 4 times in a processor)."
              },
              {
                heading: "Sauté soffritto until sweet",
                minutes: 4,
                text: "Heat olive oil in a wide skillet over medium heat and sauté the onion, carrot, celery, and garlic for 4 minutes until softened."
              }
            ]
          },
          {
            title: "Browning & Ragù Simmer",
            minutes: 16,
            steps: [
              {
                heading: "Brown mushrooms and toast walnuts",
                minutes: 6,
                text: "Add the chopped mushrooms and walnuts to the pan. Cook over medium-high heat for 6 minutes until the mushroom moisture evaporates and deep savoury aromas develop."
              },
              {
                heading: "Simmer bolognese & boil whole-wheat spaghetti",
                minutes: 10,
                text: "Stir in the tomato passata, cooked lentils, oregano, and salt, simmering gently for 10 minutes while boiling the whole-wheat spaghetti until al dente in salted water."
              }
            ]
          },
          {
            title: "Tossing & Fresh Basil Finish",
            minutes: 4,
            steps: [
              {
                heading: "Emulsify pasta with vegan ragù",
                minutes: 4,
                text: "Transfer the drained spaghetti directly into the mushroom-walnut ragù with a splash of pasta water, toss over low heat for 2 minutes, and scatter torn fresh basil leaves on top."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Gazdag erdei gombás és pirított diós vegán bolognai spagetti",
        excerpt:
          "Apróra vágott barna csiperke, pirított dió és lencse fűszeres olasz paradicsommártásban összefőzve, teljes kiőrlésű spagettivel.",
        description: [
          "Az apróra vágott barna csiperke és pirított dió húsmentesen is telt, karakteres ragu-textúrát ad, miközben növényi omega-3 zsírsavakkal, B-vitaminokkal és rostokkal gazdagítja a vacsorát.",
          "A sárgarépás-zelleres alappal, lencsével és oregánós passatával összefőzött mártás sűrűn bevonja a teljes kiőrlésű spagettit, így mindössze 30 perc alatt tartalmas, melengető növényi fogás készül."
        ],
        highlights: ["100% Vegán", "Omega-3 dióval", "Teljes kiőrlésű tészta"],
        ingredients: [
          { name: "Teljes kiőrlésű spagetti", qty: 240, unit: "g" },
          { name: "Barna csiperkegomba, finomra aprítva", qty: 300, unit: "g" },
          { name: "Dióbél, apróra vágva", qty: 75, unit: "g" },
          { name: "Főtt barna vagy vöröslencse", qty: 150, unit: "g" },
          { name: "Olasz passzírozott paradicsom (passata)", qty: 400, unit: "g" },
          { name: "Sárgarépa és szárzeller, apróra kockázva", qty: 120, unit: "g" },
          { name: "Vöröshagyma, finomra aprítva", qty: 1, unit: "db" },
          { name: "Fokhagymagerezd, zúzva", qty: 2, unit: "gerezd" },
          { name: "Friss bazsalikom és szárított oregánó", qty: 1, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Zöldségalap és gomba-dió aprítás",
            minutes: 10,
            steps: [
              {
                heading: "Zöldségek, gomba és dió aprítása",
                minutes: 6,
                text: "Kockázd egészen apróra a hagymát, sárgarépát és szárzellert. Vágd morzsalékosra a barna csiperkét és a diót késsel vagy néhány rövid aprítógépes impulzussal."
              },
              {
                heading: "Zöldségalap dinsztelése",
                minutes: 4,
                text: "Melegítsd fel az olívaolajat egy széles serpenyőben, és párold puhára a hagymát, répát, zellert és fokhagymát 4 perc alatt."
              }
            ]
          },
          {
            title: "Pirítás és bolognai ragu főzése",
            minutes: 16,
            steps: [
              {
                heading: "Gomba és dió lepirítása",
                minutes: 6,
                text: "Add a serpenyőhöz az aprított gombát és diót. Pirítsd élénkebb lángon 6 percig, amíg a gomba leve elpárolog és mély, pörzsös illatot kap."
              },
              {
                heading: "Ragu összefőzése és tésztafőzés",
                minutes: 10,
                text: "Öntsd fel a passatával, add hozzá a főtt lencsét, oregánót és sót, majd gyöngyöztesd 10 percig, miközben lobogó sós vízben al dentére főzöd a spagettit."
              }
            ]
          },
          {
            title: "Összeforgatás és tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Spagetti összeforgatása friss bazsalikommal",
                minutes: 4,
                text: "Szedd a leszűrt tésztát egyenesen a gombás-diós raguba egy kevés főzővízzel, forgasd össze 2 perc alatt, és tépkedj rá friss bazsalikomleveleket."
              }
            ]
          }
        ]
      }
    },

    {
      id: "vegan-crispy-sesame-tofu-broccoli-stirfry",
      category: "vegan",
      image: "./images/vegan-sesame-tofu-broccoli.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 25,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Crispy Sesame-Ginger Tofu & Broccoli Stir-Fry with Brown Rice",
        excerpt:
          "Golden pan-crisped extra-firm tofu cubes and bright green broccoli florets tossed in a glossy ginger-garlic tamari glaze over steamed brown rice.",
        description: [
          "Pressing extra-firm tofu briefly and dusting it lightly with cornstarch gives every cube a shatter-crisp golden exterior in just a teaspoon of sesame oil — no deep-frying required.",
          "Tossed quickly with crisp-tender steamed broccoli, fresh ginger, garlic, and toasted sesame seeds, it delivers complete soy amino acids and calcium alongside complex whole-grain rice."
        ],
        highlights: ["100% Vegan", "Complete Soy Protein", "25-Minute Wok"],
        ingredients: [
          { name: "Extra-firm tofu, pressed and cubed 2 cm", qty: 280, unit: "g" },
          { name: "Fresh broccoli florets", qty: 260, unit: "g" },
          { name: "Cooked brown or jasmine rice", qty: 280, unit: "g" },
          { name: "Cornstarch (for crisp coating)", qty: 1, unit: "tbsp" },
          { name: "Reduced-sodium soy sauce or tamari", qty: 2, unit: "tbsp" },
          { name: "Pure maple syrup", qty: 1, unit: "tsp" },
          { name: "Rice vinegar", qty: 1, unit: "tbsp" },
          { name: "Fresh ginger & garlic, finely grated", qty: 1, unit: "tbsp" },
          { name: "Toasted sesame oil", qty: 2, unit: "tsp" },
          { name: "Toasted sesame seeds & sliced spring onion", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Tofu Pressing & Glaze Whisk",
            minutes: 8,
            steps: [
              {
                heading: "Cube and dust tofu",
                minutes: 5,
                text: "Pat the extra-firm tofu thoroughly dry with a clean kitchen towel, cut into 2 cm cubes, and toss gently with cornstarch and a pinch of pepper."
              },
              {
                heading: "Whisk ginger-sesame sauce",
                minutes: 3,
                text: "Whisk soy sauce, rice vinegar, maple syrup, grated ginger, garlic, and 2 tablespoons of water in a small cup."
              }
            ]
          },
          {
            title: "Crisping Tofu & Steaming Broccoli",
            minutes: 13,
            steps: [
              {
                heading: "Pan-crisp the tofu cubes",
                minutes: 9,
                text: "Warm toasted sesame oil in a wide non-stick skillet over medium-high heat. Sear the tofu cubes for 8 to 9 minutes, turning to crisp all sides golden."
              },
              {
                heading: "Steam-sear broccoli florets",
                minutes: 4,
                text: "Push tofu to the side, add broccoli florets with 3 tablespoons of water, cover for 3 minutes until bright emerald green and crisp-tender, then uncover."
              }
            ]
          },
          {
            title: "Glazing & Serving",
            minutes: 4,
            steps: [
              {
                heading: "Coat in glossy glaze over rice",
                minutes: 4,
                text: "Pour the ginger-tamari glaze into the hot pan and toss for 2 minutes until shiny and bubbling. Serve over warm rice topped with sesame seeds and spring onion."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Ropogós szezámos-gyömbéres tofu és brokkoli pirítva, barna rizzsel",
        excerpt:
          "Aranybarnára pirított, kívül ropogós tofukockák és élénkzöld brokkolirózsák gyömbéres-fokhagymás szójamázban, meleg barna rizsen.",
        description: [
          "A szárazra törölt kemény tofu vékony keményítőréteggel bevonva mindössze két teáskanál szezámolajon is ropogós, aranybarna kérget kap bő olajban sütés nélkül.",
          "A roppanós brokkolival, friss gyömbérrel, fokhagymával és pirított szezámmaggal összeforgatva teljes értékű növényi aminosav-profilt és kalciumot nyújt egy 25 perces hétköznapi tányéron."
        ],
        highlights: ["100% Vegán", "Teljes értékű szójafehérje", "25 perces fogás"],
        ingredients: [
          { name: "Kemény natúr tofu, szárazra törölve, 2 cm-es kockákban", qty: 280, unit: "g" },
          { name: "Friss brokkolirózsák", qty: 260, unit: "g" },
          { name: "Főtt barna vagy jázminrizs", qty: 280, unit: "g" },
          { name: "Étkezési kukoricakeményítő", qty: 1, unit: "ek" },
          { name: "Csökkentett sótartalmú szójaszósz (vagy tamari)", qty: 2, unit: "ek" },
          { name: "Juharszirup (vagy agávé)", qty: 1, unit: "tk" },
          { name: "Rizsecet", qty: 1, unit: "ek" },
          { name: "Friss gyömbér és fokhagyma, finomra reszelve", qty: 1, unit: "ek" },
          { name: "Pirított szezámolaj", qty: 2, unit: "tk" },
          { name: "Pirított szezámmag és karikázott újhagyma", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Tofu előkészítése és máz kikeverése",
            minutes: 8,
            steps: [
              {
                heading: "Tofu kockázása és forgatása",
                minutes: 5,
                text: "Itasd szárazra a tofut tiszta konyharuhával, vágd 2 cm-es kockákra, majd óvatosan forgasd meg a kukoricakeményítőben egy csipet borssal."
              },
              {
                heading: "Gyömbéres-szezámos máz elkészítése",
                minutes: 3,
                text: "Keverd össze egy kis pohárban a szójaszószt, rizsecetet, juharszirupot, reszelt gyömbért, fokhagymát és 2 evőkanál vizet."
              }
            ]
          },
          {
            title: "Tofu pirítása és brokkoli párolása",
            minutes: 13,
            steps: [
              {
                heading: "Tofukockák ropogósra sütése",
                minutes: 9,
                text: "Hevítsd fel a szezámolajat egy tapadásmentes serpenyőben közepesnél erősebb lángon. Pirítsd a tofukockákat 8-9 percig, minden oldalukat aranybarnára fordítva."
              },
              {
                heading: "Brokkoli gőzöléses pirítása",
                minutes: 4,
                text: "Told félre a tofut, dobd mellé a brokkolit 3 evőkanál vízzel, fedd le 3 percre, amíg élénkzöld és roppanós lesz, majd vedd le a fedőt."
              }
            ]
          },
          {
            title: "Fényezés és tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Összeforgatás a mázzal és tálalás rizsen",
                minutes: 4,
                text: "Öntsd a gyömbéres szószt a forró serpenyőbe, forgasd össze 2 perc alatt, amíg fényesen besűrűsödik, és tálald meleg rizsen szezámmaggal és újhagymával."
              }
            ]
          }
        ]
      }
    },

    {
      id: "vegan-quinoa-black-bean-stuffed-peppers",
      category: "vegan",
      image: "./images/vegan-quinoa-stuffed-peppers.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 38,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Mediterranean Herb Quinoa & Black Bean Stuffed Bell Peppers",
        excerpt:
          "Sweet oven-roasted red bell pepper halves filled with fluffy quinoa, black beans, sun-dried tomatoes, sweetcorn, and fresh parsley-lemon dressing.",
        description: [
          "Bell peppers sweeten dramatically in the oven while packing more than twice the daily requirement of vitamin C. Stuffing them with quinoa and black beans creates a colourful, naturally gluten-free vegan main dish.",
          "Diced sun-dried tomatoes, smoked paprika, garlic, and a finishing drizzle of lemon-parsley olive oil bring sunny Mediterranean brightness without needing any cheese topping."
        ],
        highlights: ["100% Vegan", "Naturally Gluten-Free", "Complete Plant Protein"],
        ingredients: [
          { name: "Large red or yellow bell peppers, halved lengthwise", qty: 2, unit: "pcs" },
          { name: "Dry white or tricolour quinoa, rinsed", qty: 110, unit: "g" },
          { name: "Cooked black beans, rinsed", qty: 180, unit: "g" },
          { name: "Sweetcorn kernels", qty: 80, unit: "g" },
          { name: "Sun-dried tomatoes, finely chopped", qty: 40, unit: "g" },
          { name: "Fresh flat-leaf parsley, chopped", qty: 3, unit: "tbsp" },
          { name: "Garlic clove, minced", qty: 1, unit: "clove" },
          { name: "Smoked paprika & dried oregano", qty: 1.5, unit: "tsp" },
          { name: "Extra-virgin olive oil & lemon juice", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Pepper Prep & Quinoa Start",
            minutes: 10,
            steps: [
              {
                heading: "Halve peppers and pre-roast",
                minutes: 5,
                text: "Preheat the oven to 200 °C (395 °F). Slice the bell peppers in half lengthwise, remove seeds while keeping stems intact, brush lightly with olive oil, and place cut-side up in a baking dish."
              },
              {
                heading: "Start cooking quinoa",
                minutes: 5,
                text: "Rinse the quinoa thoroughly, combine in a small pot with 220 ml salted water, and bring to a gentle simmer."
              }
            ]
          },
          {
            title: "Filling Mix & Oven Baking",
            minutes: 24,
            steps: [
              {
                heading: "Simmer quinoa & soften pepper shells",
                minutes: 12,
                text: "Pre-bake the empty pepper halves in the oven for 12 minutes while the quinoa absorbs all water and turns fluffy."
              },
              {
                heading: "Stuff peppers and bake until caramelized",
                minutes: 12,
                text: "Fold black beans, sweetcorn, sun-dried tomatoes, garlic, smoked paprika, oregano, and half the parsley into the quinoa. Spoon generously into the pepper halves and bake for 12 more minutes."
              }
            ]
          },
          {
            title: "Herb-Lemon Finish",
            minutes: 4,
            steps: [
              {
                heading: "Drizzle with lemon and fresh parsley",
                minutes: 4,
                text: "Plate the warm stuffed peppers, drizzle with fresh lemon juice and remaining olive oil, and scatter vibrant chopped parsley over the top."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Mediterrán zöldfűszeres quinoával és fekete babbal töltött sült paprika",
        excerpt:
          "Sütőben édesre sült kaliforniai paprikacsónakok pergő quinoával, fekete babbal, aszalt paradicsommal, kukoricával és friss citromos petrezselyemmel töltve.",
        description: [
          "A kaliforniai paprika a sütőben karamellizálódva különösen édessé válik, miközben kiemelkedő C-vitamin-forrás. A quinoából és fekete babból álló töltelék természetesen gluténmentes, teljes értékű növényi főételt alkot.",
          "Az apróra vágott aszalt paradicsom, a füstölt paprika, a fokhagyma és a tálaláskor rálocsolt citromos-petrezselymes olívaolaj sajt nélkül is gazdag mediterrán ízvilágot ad."
        ],
        highlights: ["100% Vegán", "Gluténmentes", "Teljes értékű fehérje"],
        ingredients: [
          { name: "Nagy piros vagy sárga kaliforniai paprika, hosszában félbevágva", qty: 2, unit: "db" },
          { name: "Száraz quinoa, alaposan átöblítve", qty: 110, unit: "g" },
          { name: "Főtt fekete bab, leöblítve", qty: 180, unit: "g" },
          { name: "Csemegekukorica", qty: 80, unit: "g" },
          { name: "Aszalt paradicsom, apróra vágva", qty: 40, unit: "g" },
          { name: "Friss petrezselyemzöld, aprítva", qty: 3, unit: "ek" },
          { name: "Fokhagymagerezd, zúzva", qty: 1, unit: "gerezd" },
          { name: "Füstölt paprika és szárított oregánó", qty: 1.5, unit: "tk" },
          { name: "Extra szűz olívaolaj és citromlé", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "Paprikák előkészítése és quinoa feltevése",
            minutes: 10,
            steps: [
              {
                heading: "Paprikák félbevágása",
                minutes: 5,
                text: "Melegítsd elő a sütőt 200 °C-ra. Vágd félbe hosszában a paprikákat, távolítsd el a magházat, kend meg vékonyan olívaolajjal, és fektesd őket tepsibe."
              },
              {
                heading: "Quinoa főzésének indítása",
                minutes: 5,
                text: "Öblítsd át a quinoát, tedd fel 220 ml enyhén sós vízzel egy kis lábasban, és forrald fel."
              }
            ]
          },
          {
            title: "Töltés és sütés",
            minutes: 24,
            steps: [
              {
                heading: "Elősütés és quinoa puhítása",
                minutes: 12,
                text: "Süsd elő az üres paprikafeleket 12 percig, miközben a quinoa takaréklángon felszívja a vizet és pergőre fő."
              },
              {
                heading: "Paprikák megtöltése és készre sütése",
                minutes: 12,
                text: "Keverd a főtt quinoához a fekete babot, kukoricát, aszalt paradicsomot, fokhagymát, fűszereket és a petrezselyem felét. Halmozd a paprikákba, és süsd további 12 percig."
              }
            ]
          },
          {
            title: "Citromos-petrezselymes tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Frissítés citromlével és zöldfűszerrel",
                minutes: 4,
                text: "Tálald a meleg töltött paprikákat, csepegtesd meg friss citromlével és kevés olívaolajjal, végül szórd meg a maradék petrezselyemmel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "vegan-smoky-three-bean-avocado-chili",
      category: "vegan",
      image: "./images/vegan-three-bean-chili.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 28,
      prepMinutes: 8,
      defaultServings: 4,
      en: {
        title: "Smoky Three-Bean, Sweetcorn & Fire-Roasted Tomato Chili",
        excerpt:
          "An effortless one-pot vegan chili loaded with kidney, black, and pinto beans, sweet red pepper, smoky cumin, and cool diced avocado on top.",
        description: [
          "Combining three varieties of beans in a rich tomato-cumin broth provides standout soluble fibre, steady complex carbohydrates, and comforting smoky depth on a student-friendly pantry budget.",
          "Everything simmers together in one pot in under thirty minutes. Topping each hot bowl with creamy fresh avocado, coriander leaves, and lime juice balances the gentle chili warmth."
        ],
        highlights: ["100% Vegan", "Budget Pantry One-Pot", "High Fibre & Protein"],
        ingredients: [
          { name: "Cooked red kidney beans, rinsed", qty: 200, unit: "g" },
          { name: "Cooked black beans, rinsed", qty: 200, unit: "g" },
          { name: "Cooked pinto or cannellini beans, rinsed", qty: 200, unit: "g" },
          { name: "Crushed fire-roasted tomatoes", qty: 400, unit: "g" },
          { name: "Red bell pepper, diced", qty: 1, unit: "pcs" },
          { name: "Sweetcorn kernels", qty: 100, unit: "g" },
          { name: "Red onion, diced & 2 garlic cloves", qty: 1, unit: "pcs" },
          { name: "Ripe avocado, cubed (for topping)", qty: 1, unit: "pcs" },
          { name: "Ground cumin, smoked paprika & mild chili powder", qty: 2.5, unit: "tsp" },
          { name: "Olive oil, fresh coriander & lime wedges", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Chopping & Spice Sauté",
            minutes: 8,
            steps: [
              {
                heading: "Dice onion and bell pepper",
                minutes: 4,
                text: "Dice the red onion and red bell pepper into even cubes, mince the garlic, and rinse all three beans together in a colander."
              },
              {
                heading: "Sauté aromatics with smoky spices",
                minutes: 4,
                text: "Heat olive oil in a Dutch oven over medium heat. Cook onion, bell pepper, garlic, cumin, smoked paprika, and mild chili powder for 4 minutes."
              }
            ]
          },
          {
            title: "One-Pot Simmer",
            minutes: 16,
            steps: [
              {
                heading: "Simmer beans and tomatoes together",
                minutes: 16,
                text: "Stir in all three beans, sweetcorn, crushed tomatoes, 150 ml water, and sea salt. Simmer uncovered for 16 minutes, mashing a few beans against the pot side to naturally thicken the chili."
              }
            ]
          },
          {
            title: "Avocado & Lime Garnish",
            minutes: 4,
            steps: [
              {
                heading: "Top with cool avocado and lime",
                minutes: 4,
                text: "Ladle the thick, smoky chili into deep bowls and finish with diced ripe avocado, fresh coriander leaves, and a squeeze of lime."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Füstös hárombabos-kukoricás vegán chili friss avokádóval",
        excerpt:
          "Egyszerű, pénztárcabarát egytál vegán chili vörös-, fekete- és tarkababbal, édes paprikával, római köménnyel és krémes avokádókockákkal.",
        description: [
          "A háromféle hüvelyes füstös-paradicsomos alapban összefőzve kiemelkedő vízoldékony rosttartalmat, egyenletes energiát és mély, házias ízeket ad minimális kamraalapanyagokból.",
          "Minden egyetlen lábasban, szűk fél óra alatt elkészül. A forró chili tetejére halmozott hűs avokádó, friss koriander és lime-lé tökéletes egyensúlyt teremt."
        ],
        highlights: ["100% Vegán", "Pénztárcabarát egytál", "Kiemelkedő rostforrás"],
        ingredients: [
          { name: "Főtt vörösbab, leöblítve", qty: 200, unit: "g" },
          { name: "Főtt fekete bab, leöblítve", qty: 200, unit: "g" },
          { name: "Főtt tarkabab vagy fehérbab, leöblítve", qty: 200, unit: "g" },
          { name: "Darabolt paradicsomkonzerv", qty: 400, unit: "g" },
          { name: "Piros kaliforniai paprika, felkockázva", qty: 1, unit: "db" },
          { name: "Csemegekukorica", qty: 100, unit: "g" },
          { name: "Lilahagyma felkockázva és 2 gerezd fokhagyma", qty: 1, unit: "db" },
          { name: "Érett avokádó, felkockázva (a tetejére)", qty: 1, unit: "db" },
          { name: "Római kömény, füstölt paprika és enyhe chili", qty: 2.5, unit: "tk" },
          { name: "Olívaolaj, friss koriander és lime-gerezd", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Aprítás és fűszeres alap",
            minutes: 8,
            steps: [
              {
                heading: "Zöldségek kockázása és babok öblítése",
                minutes: 4,
                text: "Kockázd fel a hagymát és a kaliforniai paprikát, zúzd össze a fokhagymát, a háromféle babot pedig öblítsd át szűrőben."
              },
              {
                heading: "Füstös fűszerek és zöldségek pirítása",
                minutes: 4,
                text: "Melegítsd fel az olívaolajat egy lábasban, és pirítsd együtt a hagymát, paprikát, fokhagymát, római köményt, füstölt paprikát és chilit 4 percig."
              }
            ]
          },
          {
            title: "Egylábasos összefőzés",
            minutes: 16,
            steps: [
              {
                heading: "Babok és paradicsom sűrűre főzése",
                minutes: 16,
                text: "Forgasd bele a babokat, a kukoricát, a paradicsomot, 150 ml vizet és sót. Fedő nélkül gyöngyöztesd 16 percig; néhány babszemet nyomj szét a fakanállal, hogy sűrűbb legyen."
              }
            ]
          },
          {
            title: "Avokádós-lime-os tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Tálalás avokádóval és friss lime-mal",
                minutes: 4,
                text: "Szedd a forró, sűrű chilit mély tálkákba, halmozd a tetejére a kockázott avokádót, szórd meg korianderrel, és csepegtess rá lime-levet."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       CHICKEN (+4 Easy Dishes, including Chicken & Rice)
       ====================================================================== */
    {
      id: "easy-garlic-herb-chicken-and-fluffy-rice",
      category: "chicken",
      image: "./images/chicken-garlic-herb-rice.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 25,
      prepMinutes: 7,
      defaultServings: 2,
      en: {
        title: "Classic Easy Garlic-Herb Chicken & Fluffy Jasmine Rice",
        excerpt:
          "Juicy golden pan-seared chicken breast bites seasoned with garlic, lemon, and parsley, served beside cloud-fluffy jasmine rice and crisp steamed greens.",
        description: [
          "Chicken and rice is the timeless staple of clean eating and student meal prep — and cooking the chicken cut into even bite-sized pieces over medium-high heat keeps it remarkably juicy in just seven minutes on the stove.",
          "Paired with fragrant steamed jasmine rice, a squeeze of fresh lemon, garlic-parsley pan juices, and crisp cucumber or steamed broccoli on the side, it delivers high protein, easy digestion, and zero fuss."
        ],
        highlights: ["1-Star Effortless", "42g Lean Protein", "Meal-Prep Staple"],
        ingredients: [
          { name: "Boneless skinless chicken breast, cut into 2.5 cm bites", qty: 340, unit: "g" },
          { name: "Dry jasmine or basmati rice, rinsed", qty: 150, unit: "g" },
          { name: "Garlic cloves, finely minced", qty: 2, unit: "cloves" },
          { name: "Fresh flat-leaf parsley, chopped", qty: 2, unit: "tbsp" },
          { name: "Fresh lemon juice", qty: 1.5, unit: "tbsp" },
          { name: "Dried oregano & sweet paprika", qty: 1, unit: "tsp" },
          { name: "Extra-virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Crisp cucumber or steamed broccoli florets (side)", qty: 160, unit: "g" },
          { name: "Sea salt & black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Rice Start & Chicken Seasoning",
            minutes: 7,
            steps: [
              {
                heading: "Put jasmine rice on to steam",
                minutes: 3,
                text: "Rinse the jasmine rice until the water runs clear. Combine in a small pot with 280 ml salted water, bring to a boil, cover tightly, and reduce heat to low."
              },
              {
                heading: "Dice and season chicken breast",
                minutes: 4,
                text: "Cut the chicken breast into even 2.5 cm cubes and toss with oregano, sweet paprika, salt, black pepper, and half the minced garlic."
              }
            ]
          },
          {
            title: "Golden Skillet Sear",
            minutes: 14,
            steps: [
              {
                heading: "Sear chicken bites until golden and juicy",
                minutes: 8,
                text: "Heat olive oil in a wide skillet over medium-high heat. Lay the chicken pieces in a single layer and sear undisturbed for 4 minutes, then toss and cook for 3 to 4 minutes until cooked through."
              },
              {
                heading: "Toss with garlic, lemon, and rest rice",
                minutes: 6,
                text: "Lower the heat, add the remaining garlic, lemon juice, and a splash of water to deglaze the golden pan bits, while letting the cooked rice rest covered off the heat."
              }
            ]
          },
          {
            title: "Fluffing & Plating",
            minutes: 4,
            steps: [
              {
                heading: "Fluff rice and plate with herb chicken",
                minutes: 4,
                text: "Fluff the jasmine rice with a fork, spoon onto plates beside the glossy garlic-herb chicken and crisp greens, and scatter fresh parsley on top."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Klasszikus egyszerű fokhagymás-zöldfűszeres csirkemell pergő jázminrizzsel",
        excerpt:
          "Szaftosra pirított fokhagymás-citromos csirkemellfalatok illatos, pergő jázminrizzsel és friss zöldekkel — a tiszta étkezés legegyszerűbb alapfogása.",
        description: [
          "A csirke-rizs az egészséges, diétabarát hétköznapok és az egyetemista dobozolás örök klasszikusa. Ha a csirkemellet egyenletes falatokra vágva, kellően forró serpenyőben sütöd, mindössze néhány perc alatt szaftos és aranybarna marad.",
          "Az illatosra gőzölt jázminrizzsel, friss citromlével, petrezselyemmel és roppanós zöldségkörettel párosítva magas fehérjetartalmat, könnyű emészthetőséget és villámgyors elkészítést nyújt."
        ],
        highlights: ["1 csillagos könnyedség", "42 g tiszta fehérje", "Alap diétás kedvenc"],
        ingredients: [
          { name: "Csirkemellfilé, 2,5 cm-es kockákra vágva", qty: 340, unit: "g" },
          { name: "Száraz jázmin- vagy basmati rizs, átmosva", qty: 150, unit: "g" },
          { name: "Fokhagymagerezd, finomra aprítva", qty: 2, unit: "gerezd" },
          { name: "Friss petrezselyemzöld, aprítva", qty: 2, unit: "ek" },
          { name: "Friss citromlé", qty: 1.5, unit: "ek" },
          { name: "Szárított oregánó és édes nemes paprika", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Friss kígyóuborka vagy párolt brokkoli köretnek", qty: 160, unit: "g" },
          { name: "Tengeri só és frissen őrölt bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Rizs feltevése és csirke fűszerezése",
            minutes: 7,
            steps: [
              {
                heading: "Jázminrizs feltevése",
                minutes: 3,
                text: "Mosd át a rizst, amíg tiszta nem lesz a vize. Tedd fel 280 ml enyhén sós vízzel, forrald fel, majd fedő alatt, egészen kis lángon párold."
              },
              {
                heading: "Csirkemell kockázása és befűszerezése",
                minutes: 4,
                text: "Vágd a csirkemellet egyenletes, 2,5 cm-es kockákra, majd forgasd össze az oregánóval, édes paprikával, sóval, borssal és a fokhagyma felével."
              }
            ]
          },
          {
            title: "Aranybarna serpenyős sütés",
            minutes: 14,
            steps: [
              {
                heading: "Csirkefalatok kérgesítése",
                minutes: 8,
                text: "Hevítsd fel az olívaolajat egy széles serpenyőben. Terítsd szét a csirkét egy rétegben, pirítsd mozgatás nélkül 4 percig, majd átforgatva süsd még 3-4 percig, amíg szaftosan átsül."
              },
              {
                heading: "Fokhagymás-citromos átforgatás és rizs pihentetése",
                minutes: 6,
                text: "Vedd lejjebb a hőt, add hozzá a maradék fokhagymát, a citromlevet és egy evőkanál vizet, hogy feloldd a pörzsanyagokat, miközben a megfőtt rizst lefedve pihenteted."
              }
            ]
          },
          {
            title: "Tálalás friss petrezselyemmel",
            minutes: 4,
            steps: [
              {
                heading: "Rizs fellazítása és tálalás",
                minutes: 4,
                text: "Lazítsd fel villával a pergő jázminrizst, szedd tányérokra a szaftos fokhagymás csirke és a zöldségek mellé, végül szórd meg friss petrezselyemmel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "easy-honey-mustard-chicken-green-beans",
      category: "chicken",
      image: "./images/chicken-honey-mustard-beans.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 22,
      prepMinutes: 6,
      defaultServings: 2,
      en: {
        title: "Easy Honey-Mustard Glazed Chicken Breast & Crisp Green Beans",
        excerpt:
          "Tender chicken cutlets and vibrant green beans cooked together in one skillet and coated in a tangy, light Dijon-honey pan glaze.",
        description: [
          "Slicing chicken breasts horizontally into thin cutlets cuts the cooking time in half and ensures tender meat without pounding or marinades. Everything cooks in a single skillet for minimal washing up.",
          "A quick whisk of grainy Dijon mustard, a touch of raw honey, apple cider vinegar, and warm water creates a bright, light glaze that clings equally well to lean poultry and crisp green beans."
        ],
        highlights: ["One-Skillet Meal", "22 Minutes Total", "High Protein & Light"],
        ingredients: [
          { name: "Chicken breast fillets, sliced horizontally into 4 thin cutlets", qty: 320, unit: "g" },
          { name: "Fresh green beans, ends trimmed", qty: 240, unit: "g" },
          { name: "Dijon mustard", qty: 1.5, unit: "tbsp" },
          { name: "Raw honey", qty: 1, unit: "tbsp" },
          { name: "Apple cider vinegar or lemon juice", qty: 2, unit: "tsp" },
          { name: "Garlic clove, grated", qty: 1, unit: "clove" },
          { name: "Olive oil", qty: 2, unit: "tsp" },
          { name: "Sea salt & black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Quick Cutlet Prep & Sauce Whisk",
            minutes: 6,
            steps: [
              {
                heading: "Slice cutlets and trim beans",
                minutes: 4,
                text: "Slice each chicken breast horizontally into two thin cutlets, season with salt and pepper, and snap the stem ends off the green beans."
              },
              {
                heading: "Stir honey-mustard glaze",
                minutes: 2,
                text: "Whisk Dijon mustard, raw honey, apple cider vinegar, grated garlic, and 2 tablespoons of warm water in a small bowl."
              }
            ]
          },
          {
            title: "One-Pan Sear & Bean Steam",
            minutes: 13,
            steps: [
              {
                heading: "Sear thin chicken cutlets",
                minutes: 7,
                text: "Warm olive oil in a large skillet over medium-high heat and sear the thin chicken cutlets for 3.5 minutes per side until golden; transfer briefly to a warm plate."
              },
              {
                heading: "Blister and steam green beans",
                minutes: 6,
                text: "Toss the green beans into the same skillet with 3 tablespoons of water, cover for 4 minutes until tender-crisp, then uncover for 2 minutes."
              }
            ]
          },
          {
            title: "Glazing & Serving",
            minutes: 3,
            steps: [
              {
                heading: "Coat chicken and beans in warm glaze",
                minutes: 3,
                text: "Return the chicken cutlets to the skillet, pour over the honey-mustard mixture, and simmer for 2 to 3 minutes until glossy before plating."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egyszerű mézes-mustáros csirkemell roppanós zöldbabbal",
        excerpt:
          "Vékonyra szeletelt, szaftos csirkemell és élénkzöld ceruzabab egyetlen serpenyőben sütve, könnyű dijoni mustáros-mézes mázzal.",
        description: [
          "A csirkemell vízszintes félbevágásával pillanatok alatt átsülő, szaftos szeleteket kapunk pácolás és klopfolás nélkül. Az egész fogás egyetlen serpenyőben elkészül, így mosogatni is alig kell utána.",
          "A dijoni mustár, kevés termelői méz, almaecet és fokhagyma keveréke könnyed, fényes mázat képez, amely egyszerre emeli ki a sovány szárnyas és a roppanós zöldbab ízét."
        ],
        highlights: ["Egyserpenyős vacsora", "22 perc alatt kész", "Könnyű és fehérjedús"],
        ingredients: [
          { name: "Csirkemellfilé, hosszában 4 vékony szeletre vágva", qty: 320, unit: "g" },
          { name: "Friss zöldbab, végei lecsípve", qty: 240, unit: "g" },
          { name: "Dijoni mustár", qty: 1.5, unit: "ek" },
          { name: "Termelői méz", qty: 1, unit: "ek" },
          { name: "Almaecet vagy citromlé", qty: 2, unit: "tk" },
          { name: "Fokhagymagerezd, reszelve", qty: 1, unit: "gerezd" },
          { name: "Olívaolaj", qty: 2, unit: "tk" },
          { name: "Tengeri só és fekete bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Szeletelés és máz kikeverése",
            minutes: 6,
            steps: [
              {
                heading: "Csirke szeletelése és zöldbab tisztítása",
                minutes: 4,
                text: "Vágd a csirkemelleket vízszintesen vékony szeletekre, sózd-borsozd meg őket, a zöldbab végeit pedig csípd le."
              },
              {
                heading: "Mézes-mustáros máz összekeverése",
                minutes: 2,
                text: "Keverd simára egy kis tálban a dijoni mustárt, mézet, almaecetet, reszelt fokhagymát és 2 evőkanál vizet."
              }
            ]
          },
          {
            title: "Sütés és zöldbab párolása",
            minutes: 13,
            steps: [
              {
                heading: "Csirkeszeletek gyors elősütése",
                minutes: 7,
                text: "Melegítsd fel az olívaolajat egy nagy serpenyőben, süsd a vékony csirkeszeleteket oldalanként 3,5 percig aranybarnára, majd tedd ki őket egy tányérra."
              },
              {
                heading: "Zöldbab roppanósra párolása",
                minutes: 6,
                text: "Dobd a zöldbabot ugyanabba a serpenyőbe 3 evőkanál vízzel, fedd le 4 percre, majd fedő nélkül pirítsd még 2 percig."
              }
            ]
          },
          {
            title: "Fényezés és tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Összeforgatás a mézes-mustáros mázban",
                minutes: 3,
                text: "Tedd vissza a csirkét a zöldbab mellé, öntsd rá a mázat, és forrald össze 2-3 perc alatt, amíg fényesen bevonja a szeleteket."
              }
            ]
          }
        ]
      }
    },

    {
      id: "easy-salsa-chicken-sweetcorn-avocado-skillet",
      category: "chicken",
      image: "./images/chicken-salsa-corn-skillet.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 20,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "20-Minute One-Pan Salsa Chicken, Sweetcorn & Avocado Skillet",
        excerpt:
          "Seared cumin-spiced chicken strips simmered briefly in chunky tomato salsa with sweetcorn, finished with cool diced avocado and fresh lime.",
        description: [
          "Using clean, no-sugar tomato salsa as an instant braising sauce turns simple chicken strips into a vibrant, juicy 20-minute dinner without chopping half a dozen aromatics.",
          "Sweetcorn adds natural crunch and fibre while fresh avocado cubes on top supply heart-healthy monounsaturated fats — delicious on its own for a low-carb plate or spooned beside rice."
        ],
        highlights: ["20-Minute Dinner", "1-Star Simplicity", "Diet-Friendly"],
        ingredients: [
          { name: "Chicken breast, sliced into finger-sized strips", qty: 320, unit: "g" },
          { name: "Chunky tomato salsa (no added sugar)", qty: 200, unit: "g" },
          { name: "Sweetcorn kernels, drained", qty: 120, unit: "g" },
          { name: "Ripe avocado, diced", qty: 1, unit: "pcs" },
          { name: "Ground cumin & sweet paprika", qty: 1.5, unit: "tsp" },
          { name: "Olive oil", qty: 2, unit: "tsp" },
          { name: "Fresh lime juice & chopped coriander or parsley", qty: 1, unit: "tbsp" },
          { name: "Sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Quick Slicing",
            minutes: 5,
            steps: [
              {
                heading: "Slice chicken strips and season",
                minutes: 5,
                text: "Slice the chicken breast into even strips and toss with cumin, sweet paprika, and sea salt."
              }
            ]
          },
          {
            title: "Sear & Salsa Simmer",
            minutes: 12,
            steps: [
              {
                heading: "Sear chicken strips golden",
                minutes: 6,
                text: "Heat olive oil in a skillet over medium-high heat and sear the chicken strips for 6 minutes, turning once, until lightly browned."
              },
              {
                heading: "Simmer in salsa and sweetcorn",
                minutes: 6,
                text: "Pour in the tomato salsa and sweetcorn kernels. Simmer gently for 6 minutes until the chicken is tender and coated in thick tomato sauce."
              }
            ]
          },
          {
            title: "Fresh Avocado Finish",
            minutes: 3,
            steps: [
              {
                heading: "Top with avocado, herbs, and lime",
                minutes: 3,
                text: "Remove the skillet from the heat, scatter diced avocado and fresh herbs over the top, finish with lime juice, and serve straight away."
              }
            ]
          }
        ]
      },
      hu: {
        title: "20 perces egyserpenyős paradicsomos-kukoricás csirkemell avokádóval",
        excerpt:
          "Köményes csirkemellcsíkok darabos paradicsomsalsában és édes kukoricával összefőzve, a tetején friss avokádókockákkal és lime-mal.",
        description: [
          "Egy jó minőségű, hozzáadott cukortól mentes paradicsomsalsa pillanatok alatt szaftos mártássá alakul a serpenyőben, így hosszadalmas aprítás nélkül, 20 perc alatt kész a meleg vacsora.",
          "A roppanós kukorica természetes édességet, a tetejére szórt friss avokádó pedig szívbarát telítetlen zsírsavakat ad — önmagában könnyű diétás fogásként vagy rizzsel is kiváló."
        ],
        highlights: ["20 perces vacsora", "1 csillagos egyszerűség", "Diétabarát"],
        ingredients: [
          { name: "Csirkemellfilé, ujjnyi csíkokra vágva", qty: 320, unit: "g" },
          { name: "Darabos paradicsomsalsa (cukormentes)", qty: 200, unit: "g" },
          { name: "Csemegekukorica, lecsepegtetve", qty: 120, unit: "g" },
          { name: "Érett avokádó, felkockázva", qty: 1, unit: "db" },
          { name: "Őrölt római kömény és édes paprika", qty: 1.5, unit: "tk" },
          { name: "Olívaolaj", qty: 2, unit: "tk" },
          { name: "Friss lime-lé és aprított koriander vagy petrezselyem", qty: 1, unit: "ek" },
          { name: "Tengeri só", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Gyors csíkozás",
            minutes: 5,
            steps: [
              {
                heading: "Csirkemell csíkozása és fűszerezése",
                minutes: 5,
                text: "Vágd egyenletes csíkokra a csirkemellet, és forgasd össze a római köménnyel, édes paprikával és tengeri sóval."
              }
            ]
          },
          {
            title: "Pirítás és salsás összefőzés",
            minutes: 12,
            steps: [
              {
                heading: "Csirkecsíkok elősütése",
                minutes: 6,
                text: "Hevítsd fel az olívaolajat egy serpenyőben, és pirítsd a csirkecsíkokat 6 percig egyszer átforgatva."
              },
              {
                heading: "Összefőzés salsával és kukoricával",
                minutes: 6,
                text: "Öntsd rá a paradicsomsalsát és a kukoricát, majd gyöngyöztesd 6 percig, amíg a hús szaftosan átpuhul és a mártás besűrűsödik."
              }
            ]
          },
          {
            title: "Avokádós tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Díszítés avokádóval és lime-lével",
                minutes: 3,
                text: "Vedd le a serpenyőt a tűzről, szórd a tetejére a kockázott avokádót és zöldfűszert, csepegtess rá friss lime-ot, és tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "easy-oven-baked-herb-chicken-strips",
      category: "chicken",
      image: "./images/chicken-oven-herb-strips.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 24,
      prepMinutes: 7,
      defaultServings: 2,
      en: {
        title: "Easy Oven-Baked Crispy Herb Chicken Tenders with Garlic Yogurt Dip",
        excerpt:
          "Juicy chicken tenders coated in lightly toasted whole-grain crumbs and herbs, baked crisp without frying and served with cool garlic-chive Greek yogurt.",
        description: [
          "Brushing chicken tenders lightly with Greek yogurt instead of beaten eggs locks moisture inside the lean breast meat while helping seasoned whole-wheat crumbs bake into a crisp golden crust.",
          "With zero oil-frying and a protein-packed garlic yogurt dip on the side, this healthy home-made take on chicken strips feels indulgent yet fits cleanly into an everyday fitness diet."
        ],
        highlights: ["Oven-Baked, Never Fried", "High Protein", "Kid & Student Favourite"],
        ingredients: [
          { name: "Chicken breast inner fillets (or strips)", qty: 340, unit: "g" },
          { name: "Thick 2% Greek yogurt (divided for coating & dip)", qty: 140, unit: "g" },
          { name: "Whole-grain breadcrumbs or pulsed oats", qty: 60, unit: "g" },
          { name: "Garlic powder, sweet paprika & dried Italian herbs", qty: 2, unit: "tsp" },
          { name: "Fresh chives or parsley, finely snipped", qty: 1.5, unit: "tbsp" },
          { name: "Fresh lemon juice", qty: 1, unit: "tbsp" },
          { name: "Olive oil spray or drizzle", qty: 1, unit: "tsp" },
          { name: "Sea salt & black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Crumb Coating",
            minutes: 7,
            steps: [
              {
                heading: "Coat chicken strips in yogurt and herb crumbs",
                minutes: 7,
                text: "Preheat the oven to 210 °C (410 °F). Toss chicken strips with 2 tablespoons of Greek yogurt and salt, then press into a plate of whole-grain crumbs mixed with paprika, garlic powder, and dried herbs. Arrange on a parchment-lined tray."
              }
            ]
          },
          {
            title: "Crisp Oven Baking",
            minutes: 14,
            steps: [
              {
                heading: "Bake tenders until golden",
                minutes: 14,
                text: "Drizzle a teaspoon of olive oil lightly over the strips and bake for 14 minutes, flipping halfway, until crisp on the outside and juicy inside."
              }
            ]
          },
          {
            title: "Garlic Yogurt Dip & Plating",
            minutes: 3,
            steps: [
              {
                heading: "Stir cool herb yogurt dip",
                minutes: 3,
                text: "Mix the remaining Greek yogurt with lemon juice, snipped chives, and black pepper in a dipping bowl and serve alongside the hot oven tenders."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egyszerű sütőben sült ropogós csirkecsíkok fokhagymás joghurtmártogatóssal",
        excerpt:
          "Fűszeres teljes kiőrlésű morzsába forgatott szaftos csirkemellcsíkok olaj nélkül, sütőben ropogósra sütve, hűs snidlinges görög joghurttal.",
        description: [
          "Ha a csirkemellcsíkokat tojás helyett vékonyan görög joghurttal vonjuk be, a sovány hús szaftos marad, a fűszeres teljes kiőrlésű morzsa pedig aranybarna, ropogós kérget kap a sütőben.",
          "Bő olajban sütés nélkül, fehérjedús fokhagymás-snidlinges joghurtmártogatóssal tálalva igazi bűntudatmentes, diétabarát kedvenc."
        ],
        highlights: ["Olaj nélkül, sütőben", "Magas fehérjetartalom", "Villámgyors kedvenc"],
        ingredients: [
          { name: "Csirkemellfilé, vastagabb csíkokra vágva", qty: 340, unit: "g" },
          { name: "Sűrű görög joghurt (bevonáshoz és mártogatósnak)", qty: 140, unit: "g" },
          { name: "Teljes kiőrlésű zsemlemorzsa vagy aprított zabpehely", qty: 60, unit: "g" },
          { name: "Fokhagymapor, édes paprika és szárított olasz fűszerek", qty: 2, unit: "tk" },
          { name: "Friss snidling vagy petrezselyem, aprítva", qty: 1.5, unit: "ek" },
          { name: "Friss citromlé", qty: 1, unit: "ek" },
          { name: "Olívaolaj (vékonyan meglocsolni)", qty: 1, unit: "tk" },
          { name: "Tengeri só és fekete bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Forgatás fűszeres morzsába",
            minutes: 7,
            steps: [
              {
                heading: "Csirkecsíkok bevonása",
                minutes: 7,
                text: "Melegítsd elő a sütőt 210 °C-ra. Forgasd a csirkecsíkokat 2 evőkanál sós görög joghurtba, majd hempergesd meg a paprikával, fokhagymaporral és zöldfűszerrel elkevert morzsában, és fektesd sütőpapíros tepsire."
              }
            ]
          },
          {
            title: "Sütés ropogósra",
            minutes: 14,
            steps: [
              {
                heading: "Sütés 14 perc alatt",
                minutes: 14,
                text: "Csepegtess rájuk egy teáskanál olívaolajat, és süsd 14 percig félidőben megfordítva, amíg kívül ropogósra, belül szaftosra sülnek."
              }
            ]
          },
          {
            title: "Mártogatós és tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Snidlinges joghurt kikeverése",
                minutes: 3,
                text: "Keverd össze a maradék görög joghurtot a citromlével, aprított snidlinggel és borssal, majd kínáld a forró csirkecsíkok mellé."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       PASTA (+4 — As Simple As Possible)
       ====================================================================== */
    {
      id: "simple-garlic-olive-oil-parsley-spaghetti",
      category: "pasta",
      image: "./images/pasta-simple-aglio-olio.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 15,
      prepMinutes: 4,
      defaultServings: 2,
      en: {
        title: "15-Minute Garlic, Olive Oil & Parsley Spaghetti (Aglio e Olio)",
        excerpt:
          "The simplest Italian pantry pasta: al dente spaghetti tossed with sweet golden-infused garlic slices, extra-virgin olive oil, parsley, and a pinch of chili.",
        description: [
          "Spaghetti aglio e olio proves that five honest pantry staples can make an extraordinary meal in 15 minutes flat. Warming thinly sliced garlic gently in extra-virgin olive oil infuses sweet, nutty aroma without bitterness.",
          "Whisking in a small ladle of starchy pasta cooking water turns the olive oil into a light, silky sheen that coats every strand without cream or butter."
        ],
        highlights: ["5 Pantry Ingredients", "Ready in 15 Min", "1-Star Effortless"],
        ingredients: [
          { name: "Spaghetti (whole-wheat or classic durum)", qty: 200, unit: "g" },
          { name: "Garlic cloves, thinly sliced", qty: 4, unit: "cloves" },
          { name: "Extra-virgin olive oil", qty: 2.5, unit: "tbsp" },
          { name: "Fresh flat-leaf parsley, finely chopped", qty: 3, unit: "tbsp" },
          { name: "Dried red chili flakes (optional)", qty: 0.25, unit: "tsp" },
          { name: "Sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Water Boil & Garlic Slice",
            minutes: 4,
            steps: [
              {
                heading: "Drop spaghetti and slice garlic",
                minutes: 4,
                text: "Drop spaghetti into a pot of boiling salted water. While it cooks, peel and slice the garlic cloves thinly and chop the fresh parsley."
              }
            ]
          },
          {
            title: "Gentle Garlic Infusion",
            minutes: 8,
            steps: [
              {
                heading: "Infuse olive oil with garlic",
                minutes: 8,
                text: "Place olive oil and sliced garlic into a cold wide skillet, turn heat to low, and let the garlic turn pale golden over 6 to 8 minutes while the pasta finishes boiling; add chili flakes for the last 30 seconds."
              }
            ]
          },
          {
            title: "Toss & Serve",
            minutes: 3,
            steps: [
              {
                heading: "Toss with pasta water and parsley",
                minutes: 3,
                text: "Transfer the al dente spaghetti straight into the garlic oil with 4 tablespoons of starchy pasta water and the chopped parsley. Toss vigorously for 2 minutes until glossy and plate immediately."
              }
            ]
          }
        ]
      },
      hu: {
        title: "15 perces fokhagymás-olívaolajos petrezselymes spagetti (Aglio e Olio)",
        excerpt:
          "A legegyszerűbb olasz kamratészta: al dente spagetti aranyló fokhagymaszeletekkel, extra szűz olívaolajjal, friss petrezselyemmel és egy csipet chilivel.",
        description: [
          "Az aglio e olio a bizonyíték, hogy mindössze öt alapvető hozzávalóból 15 perc alatt is nagyszerű étel születhet. A hideg olívaolajban lassan felmelegített fokhagymaszeletek édeskés, diós aromát adnak kesernyés íz nélkül.",
          "Néhány evőkanál keményítős tésztafőző víz hozzáadásával az olívaolaj tejszín vagy vaj nélkül is selymesen bevonja a tésztaszálakat."
        ],
        highlights: ["5 alapanyagból", "15 perc alatt kész", "1 csillagos egyszerűség"],
        ingredients: [
          { name: "Spagetti (teljes kiőrlésű vagy durum)", qty: 200, unit: "g" },
          { name: "Fokhagymagerezd, vékonyra szeletelve", qty: 4, unit: "gerezd" },
          { name: "Extra szűz olívaolaj", qty: 2.5, unit: "ek" },
          { name: "Friss petrezselyemzöld, finomra aprítva", qty: 3, unit: "ek" },
          { name: "Szárított chilipelyhek (elhagyható)", qty: 0.25, unit: "tk" },
          { name: "Tengeri só", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Tészta feltevése és szeletelés",
            minutes: 4,
            steps: [
              {
                heading: "Spagetti főzése és fokhagyma vágása",
                minutes: 4,
                text: "Tedd a spagettit lobogó sós vízbe. Amíg fő, szeleteld vékonyra a fokhagymát, és aprítsd fel a friss petrezselymet."
              }
            ]
          },
          {
            title: "Fokhagymás olaj készítése",
            minutes: 8,
            steps: [
              {
                heading: "Fokhagyma kíméletes aranybarnára sütése",
                minutes: 8,
                text: "Tedd az olívaolajat és a fokhagymát hideg serpenyőbe, majd kis lángon melegítsd 6-8 percig, amíg a fokhagyma halvány aranyszínű lesz; az utolsó fél percben szórd bele a chilit."
              }
            ]
          },
          {
            title: "Összeforgatás és tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Forgatás főzővízzel és petrezselyemmel",
                minutes: 3,
                text: "Szedd a leszűrt spagettit a fokhagymás olajba 4 evőkanál tésztafőző vízzel és a petrezselyemmel, forgasd össze 2 perc alatt fényesre, és azonnal tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "simple-tuna-sweetcorn-tomato-fusilli",
      category: "pasta",
      image: "./images/pasta-simple-tuna-corn.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 18,
      prepMinutes: 4,
      defaultServings: 2,
      en: {
        title: "Quick Pantry Tuna, Sweetcorn & Herb Tomato Fusilli",
        excerpt:
          "Spiral fusilli coated in a 10-minute garlic-oregano tomato sauce with flaky lean tuna and crisp sweetcorn — high-protein student comfort food.",
        description: [
          "Kept entirely in kitchen cupboards, canned tuna in spring water, sweetcorn, and tomato passata come together in the time it takes the water to boil and cook the fusilli.",
          "It delivers over 32 grams of lean protein per plate for pocket-change cost, with zero chopping beyond a single clove of garlic."
        ],
        highlights: ["Zero-Fuss Pantry Meal", "32g Lean Protein", "18 Minutes Total"],
        ingredients: [
          { name: "Fusilli pasta (whole-wheat or durum)", qty: 200, unit: "g" },
          { name: "Tuna chunks in spring water, drained", qty: 160, unit: "g" },
          { name: "Tomato passata", qty: 260, unit: "g" },
          { name: "Sweetcorn kernels, drained", qty: 100, unit: "g" },
          { name: "Garlic clove, minced", qty: 1, unit: "clove" },
          { name: "Dried oregano", qty: 1, unit: "tsp" },
          { name: "Olive oil", qty: 1, unit: "tbsp" },
          { name: "Sea salt & black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Boil Start & Cans Open",
            minutes: 4,
            steps: [
              {
                heading: "Start fusilli and drain tuna & corn",
                minutes: 4,
                text: "Drop the fusilli into boiling salted water. Drain the canned tuna and sweetcorn and mince one clove of garlic."
              }
            ]
          },
          {
            title: "Quick Tomato-Tuna Sauce",
            minutes: 11,
            steps: [
              {
                heading: "Simmer garlic passata",
                minutes: 7,
                text: "Warm olive oil in a saucepan, stir the garlic and dried oregano for 30 seconds, pour in the tomato passata, and simmer gently for 6 to 7 minutes."
              },
              {
                heading: "Fold in flaky tuna and sweetcorn",
                minutes: 4,
                text: "Flake in the drained tuna and add the sweetcorn, warming gently for 4 minutes without over-stirring so the tuna chunks stay intact."
              }
            ]
          },
          {
            title: "Combine & Plate",
            minutes: 3,
            steps: [
              {
                heading: "Toss fusilli through the sauce",
                minutes: 3,
                text: "Drain the fusilli, fold directly into the warm tuna-tomato sauce, season with cracked black pepper, and serve."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Villámgyors kamra-kedvenc tonhalas-kukoricás paradicsomos orsótészta",
        excerpt:
          "Orsótészta 10 perces fokhagymás-oregánós paradicsomszószban sovány tonhallal és roppanós kukoricával — fehérjedús, pénztárcabarát klasszikus.",
        description: [
          "Saját levében eltett tonhalból, kukoricából és passatából pontosan annyi idő alatt elkészül a teljes ebéd vagy vacsora, amíg a tészta megfő.",
          "Egyetlen gerezd fokhagymán kívül semmit sem kell aprítani hozzá, mégis adagonként több mint 32 gramm tiszta fehérjét ad minimális költségből."
        ],
        highlights: ["Kamraalapanyagokból", "32 g fehérje / adag", "18 perc alatt kész"],
        ingredients: [
          { name: "Fusilli orsótészta (teljes kiőrlésű vagy durum)", qty: 200, unit: "g" },
          { name: "Tonhalfilé sós lében, lecsepegtetve", qty: 160, unit: "g" },
          { name: "Passzírozott paradicsom (passata)", qty: 260, unit: "g" },
          { name: "Csemegekukorica, lecsepegtetve", qty: 100, unit: "g" },
          { name: "Fokhagymagerezd, zúzva", qty: 1, unit: "gerezd" },
          { name: "Szárított oregánó", qty: 1, unit: "tk" },
          { name: "Olívaolaj", qty: 1, unit: "ek" },
          { name: "Tengeri só és frissen őrölt bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Tészta feltevése és előkészítés",
            minutes: 4,
            steps: [
              {
                heading: "Tésztafőzés indítása",
                minutes: 4,
                text: "Dobd az orsótésztát lobogó sós vízbe, csepegtesd le a tonhalat és a kukoricát, és zúzd össze a fokhagymát."
              }
            ]
          },
          {
            title: "Gyors paradicsomos-tonhalas szósz",
            minutes: 11,
            steps: [
              {
                heading: "Fokhagymás passata összefőzése",
                minutes: 7,
                text: "Melegítsd fel az olívaolajat egy serpenyőben, futtasd meg rajta fél percig a fokhagymát és az oregánót, majd öntsd fel a passatával és gyöngyöztesd 6-7 percig."
              },
              {
                heading: "Tonhal és kukorica beleforgatása",
                minutes: 4,
                text: "Add hozzá a nagyobb darabokra szedett tonhalat és a kukoricát, majd melegítsd össze 4 perc alatt."
              }
            ]
          },
          {
            title: "Összeforgatás",
            minutes: 3,
            steps: [
              {
                heading: "Tészta forgatása és tálalás",
                minutes: 3,
                text: "Szűrd le a tésztát, forgasd bele a forró tonhalas-paradicsomos mártásba, borsozd meg, és azonnal tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "simple-melted-mozzarella-tomato-penne",
      category: "pasta",
      image: "./images/pasta-simple-tomato-mozzarella.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 18,
      prepMinutes: 4,
      defaultServings: 2,
      en: {
        title: "Simple 5-Ingredient Tomato, Melted Mozzarella & Basil Penne",
        excerpt:
          "Warm penne tossed in bright tomato passata with tender pockets of gently melted light mozzarella and fragrant torn basil leaves.",
        description: [
          "Inspired by Pasta alla Sorrentina stripped down to weekday simplicity, this five-ingredient dish takes less than twenty minutes on the stovetop with no oven required.",
          "Folding diced light mozzarella into the hot pasta right off the heat creates soft, stretchy pockets of mild dairy protein contrasted by sweet tomato and fresh basil."
        ],
        highlights: ["5 Ingredients Only", "18-Minute Comfort", "Kid & Beginner Friendly"],
        ingredients: [
          { name: "Penne rigate (whole-wheat or durum)", qty: 200, unit: "g" },
          { name: "Italian tomato passata", qty: 300, unit: "g" },
          { name: "Light fresh mozzarella ball, cubed", qty: 125, unit: "g" },
          { name: "Fresh basil leaves", qty: 12, unit: "pcs" },
          { name: "Garlic clove, lightly crushed", qty: 1, unit: "clove" },
          { name: "Extra-virgin olive oil & sea salt", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Boil Penne & Cube Mozzarella",
            minutes: 4,
            steps: [
              {
                heading: "Start penne and dice mozzarella",
                minutes: 4,
                text: "Cook the penne in salted boiling water. Pat the mozzarella dry and cut into small 1 cm cubes so it melts evenly without releasing excess whey."
              }
            ]
          },
          {
            title: "Bright Tomato Sauce",
            minutes: 11,
            steps: [
              {
                heading: "Simmer garlic-infused passata",
                minutes: 11,
                text: "Warm olive oil and the crushed garlic clove in a deep skillet for 1 minute, pour in the passata and a pinch of salt, and simmer gently for 10 minutes until thick and sweet, then discard the garlic clove."
              }
            ]
          },
          {
            title: "Off-Heat Mozzarella Melt",
            minutes: 3,
            steps: [
              {
                heading: "Fold in mozzarella and fresh basil",
                minutes: 3,
                text: "Drain the hot penne, toss into the tomato sauce off the heat, and fold in the mozzarella cubes and torn basil leaves for 2 minutes until softly melted."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egyszerű 5 hozzávalós paradicsomos-mozzarellás penne friss bazsalikommal",
        excerpt:
          "Meleg penne tészta édes paradicsomszószban, lágyan megolvadt könnyű mozzarellakockákkal és illatos friss bazsalikomlevelekkel.",
        description: [
          "A nápolyi sorrentói tészta hétköznapi egyszerűségre hangolt változata: mindössze öt hozzávalóból, sütő bekapcsolása nélkül, kevesebb mint húsz perc alatt az asztalra kerül.",
          "A tűzről levéve beleforgatott könnyű mozzarellakockák lágyan megolvadnak a forró tészták között, kellemes fehérjetartalmat adva a friss bazsalikomos paradicsommártásnak."
        ],
        highlights: ["Csak 5 hozzávaló", "18 perc alatt kész", "Kezdőknek is tökéletes"],
        ingredients: [
          { name: "Penne tészta (teljes kiőrlésű vagy durum)", qty: 200, unit: "g" },
          { name: "Olasz passzírozott paradicsom (passata)", qty: 300, unit: "g" },
          { name: "Könnyű (light) mozzarella golyó, felkockázva", qty: 125, unit: "g" },
          { name: "Friss bazsalikomlevél", qty: 12, unit: "db" },
          { name: "Fokhagymagerezd, enyhén megroppantva", qty: 1, unit: "gerezd" },
          { name: "Extra szűz olívaolaj és tengeri só", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Tészta feltevése és sajt kockázása",
            minutes: 4,
            steps: [
              {
                heading: "Penne főzése és mozzarella előkészítése",
                minutes: 4,
                text: "Tedd fel főni a pennét lobogó sós vízben. Itasd le a mozzarellát, és vágd 1 cm-es kockákra."
              }
            ]
          },
          {
            title: "Gyors paradicsommártás",
            minutes: 11,
            steps: [
              {
                heading: "Fokhagymás passata beforralása",
                minutes: 11,
                text: "Melegítsd az olívaolajat a megroppantott fokhagymával 1 percig egy mély serpenyőben, öntsd hozzá a passatát és a sót, főzd 10 percig sűrűre, majd vedd ki a fokhagymát."
              }
            ]
          },
          {
            title: "Mozzarella beleolvasztása",
            minutes: 3,
            steps: [
              {
                heading: "Összeforgatás mozzarellával és bazsalikommal",
                minutes: 3,
                text: "Szűrd le a forró pennét, húzd le a szószt a tűzről, majd forgasd össze a tésztát a mozzarellakockákkal és a tépkedett bazsalikommal 2 perc alatt, amíg a sajt lágyan megolvad."
              }
            ]
          }
        ]
      }
    },

    {
      id: "simple-zucchini-garlic-parmesan-spaghetti",
      category: "pasta",
      image: "./images/pasta-simple-zucchini-parmesan.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 18,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "Simple Pan-Sautéed Zucchini, Garlic & Parmesan Spaghetti",
        excerpt:
          "Light everyday spaghetti tossed with tender golden zucchini half-moons, garlic, lemon zest, and finely grated Parmigiano-Reggiano.",
        description: [
          "One medium courgette per person adds generous vegetable volume and potassium to a bowl of pasta while keeping preparation effortless.",
          "Sautéing the zucchini coins until golden and sweet, then tossing with starchy pasta water and aged Parmesan creates a light, naturally creamy coating with zero heavy cream."
        ],
        highlights: ["6 Simple Ingredients", "Light & Veggie-Rich", "18 Minutes Total"],
        ingredients: [
          { name: "Spaghetti (whole-wheat or durum)", qty: 190, unit: "g" },
          { name: "Fresh green zucchini, sliced into thin half-moons", qty: 300, unit: "g" },
          { name: "Parmigiano-Reggiano, finely grated", qty: 35, unit: "g" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Extra-virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Lemon zest & cracked black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Slice Zucchini & Boil Water",
            minutes: 5,
            steps: [
              {
                heading: "Cut zucchini half-moons and drop pasta",
                minutes: 5,
                text: "Bring salted water to a boil and add the spaghetti. Halve the zucchini lengthwise and slice into thin 4 mm half-moons."
              }
            ]
          },
          {
            title: "Golden Zucchini Sauté",
            minutes: 9,
            steps: [
              {
                heading: "Sauté zucchini and garlic until golden",
                minutes: 9,
                text: "Warm olive oil in a wide skillet over medium-high heat. Sauté the zucchini slices for 8 minutes until lightly browned and tender, adding minced garlic for the final minute."
              }
            ]
          },
          {
            title: "Parmesan Toss",
            minutes: 4,
            steps: [
              {
                heading: "Emulsify with pasta water and Parmesan",
                minutes: 4,
                text: "Add drained spaghetti and 4 tablespoons of pasta water to the zucchini skillet off the heat. Toss with grated Parmesan, lemon zest, and black pepper until silky."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egyszerű pirított cukkinis-fokhagymás parmezános spagetti",
        excerpt:
          "Könnyű hétköznapi spagetti aranybarnára pirított zsenge cukkinikarikákkal, fokhagymával, citromhéjjal és frissen reszelt parmezánnal.",
        description: [
          "Fejenként egy közepes cukkini bőséges zöldségmennyiséggel és rosttal könnyíti meg a tésztaételt, miközben az előkészítés mindössze néhány percet vesz igénybe.",
          "Az aranybarnára pirított cukkini egy kevés tésztafőző vízzel és érett parmezánnal összeforgatva tejszín nélkül is könnyed, krémes bevonatot ad."
        ],
        highlights: ["6 egyszerű hozzávaló", "Zöldségben gazdag", "18 perc alatt kész"],
        ingredients: [
          { name: "Spagetti (teljes kiőrlésű vagy durum)", qty: 190, unit: "g" },
          { name: "Friss zsenge cukkini, vékony félkarikákra vágva", qty: 300, unit: "g" },
          { name: "Parmezán sajt, finomra reszelve", qty: 35, unit: "g" },
          { name: "Fokhagymagerezd, aprítva", qty: 2, unit: "gerezd" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Reszelt citromhéj és frissen őrölt bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Cukkini szeletelése és tésztafőzés",
            minutes: 5,
            steps: [
              {
                heading: "Tészta feltevése és cukkini vágása",
                minutes: 5,
                text: "Tedd a spagettit lobogó sós vízbe. Vágd félbe hosszában a cukkinit, majd szeleteld 4 mm vékony félkarikákra."
              }
            ]
          },
          {
            title: "Cukkini pirítása",
            minutes: 9,
            steps: [
              {
                heading: "Cukkini és fokhagyma aranybarnára sütése",
                minutes: 9,
                text: "Hevítsd fel az olívaolajat egy széles serpenyőben, pirítsd a cukkinit 8 percig, amíg szép színt kap, majd az utolsó percben forgasd hozzá a fokhagymát."
              }
            ]
          },
          {
            title: "Parmezános összeforgatás",
            minutes: 4,
            steps: [
              {
                heading: "Krémesítés főzővízzel és parmezánnal",
                minutes: 4,
                text: "Húzd le a serpenyőt a tűzről, forgasd bele a leszűrt spagettit 4 evőkanál főzővízzel, a reszelt parmezánnal, citromhéjjal és friss borssal."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       BREAKFAST (Moved from Egg — Classic Ham & Eggs)
       ====================================================================== */
    {
      id: "classic-skillet-ham-and-eggs",
      category: "breakfast",
      image: "./images/egg-classic-ham-and-eggs.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 12,
      prepMinutes: 3,
      defaultServings: 2,
      en: {
        title: "Classic Skillet Ham & Eggs with Snipped Chives & Sourdough",
        excerpt:
          "Lightly caramelized lean butcher's ham and sunny-side pasture-raised eggs cooked gently in one skillet with sweet cherry tomatoes, chives, and whole-grain toast.",
        description: [
          "A clean, balanced take on the beloved breakfast and quick supper classic: choosing lean 96%-meat smoked ham instead of heavy bacon keeps saturated fat low while delivering deep savoury flavour in seconds.",
          "Cooking the pasture-raised eggs over gentle medium-low heat preserves tender whites and velvety golden yolks, paired with blistered cherry tomatoes and toasted whole-grain sourdough."
        ],
        highlights: ["Ready in 12 Min", "High Complete Protein", "1-Star Classic"],
        ingredients: [
          { name: "Pasture-raised large eggs", qty: 4, unit: "pcs" },
          { name: "Lean smoked pork or turkey ham slices", qty: 110, unit: "g" },
          { name: "Whole-grain sourdough bread slices", qty: 2, unit: "slices" },
          { name: "Ripe cherry tomatoes, halved", qty: 100, unit: "g" },
          { name: "Fresh green chives, finely snipped", qty: 1, unit: "tbsp" },
          { name: "Olive oil or grass-fed butter", qty: 1, unit: "tsp" },
          { name: "Cracked black pepper & pinch of sea salt", qty: 0.25, unit: "tsp" }
        ],
        sections: [
          {
            title: "Quick Prep",
            minutes: 3,
            steps: [
              {
                heading: "Halve tomatoes and snip chives",
                minutes: 3,
                text: "Halve the cherry tomatoes, snip the fresh chives, and pop the whole-grain sourdough slices into the toaster."
              }
            ]
          },
          {
            title: "Searing Ham & Gentle Egg Fry",
            minutes: 7,
            steps: [
              {
                heading: "Sear lean ham and blister tomatoes",
                minutes: 3,
                text: "Warm olive oil in a non-stick or cast-iron skillet over medium heat. Sear the lean ham slices for 1.5 minutes per side alongside the halved cherry tomatoes, pushing them neatly to one side of the pan."
              },
              {
                heading: "Cook sunny-side eggs gently",
                minutes: 4,
                text: "Lower heat to medium-low, crack the four eggs carefully into the skillet, and cook gently for 4 minutes until the whites are set and the yolks remain glossy and runny."
              }
            ]
          },
          {
            title: "Chive Finish & Serve",
            minutes: 2,
            steps: [
              {
                heading: "Season and serve warm with toast",
                minutes: 2,
                text: "Sprinkle snipped fresh chives and cracked black pepper over the eggs and serve immediately alongside the crisp whole-grain toast."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Klasszikus serpenyős Ham & Eggs sovány sonkával és snidlinggel",
        excerpt:
          "Enyhén megpirított, magas hústartalmú sovány sonka és lágy sárgájú tükörtojás koktélparadicsommal, friss snidlinggel és teljes kiőrlésű pirítóssal.",
        description: [
          "Az örök reggeli és gyors vacsoraklasszikus tiszta, egészségtudatos formában: zsíros szalonna helyett magas hústartalmú sovány sonkával készítve alacsony marad a telítettzsír-tartalom, miközben az íze telt és házias.",
          "A mérsékelt lángon sütött szabadtartású tojások fehérjéje lágy, sárgájuk krémes marad, a mellé dobott koktélparadicsom és teljes kiőrlésű kovászos pirítós pedig teljessé teszi az étkezést."
        ],
        highlights: ["12 perc alatt kész", "Teljes értékű fehérje", "1 csillagos klasszikus"],
        ingredients: [
          { name: "Szabadtartású nagy tojás", qty: 4, unit: "db" },
          { name: "Magas hústartalmú sovány füstölt sonka vagy pulykasonka", qty: 110, unit: "g" },
          { name: "Teljes kiőrlésű kovászos kenyér", qty: 2, unit: "szelet" },
          { name: "Érett koktélparadicsom, félbevágva", qty: 100, unit: "g" },
          { name: "Friss snidling, aprítva", qty: 1, unit: "ek" },
          { name: "Olívaolaj vagy kevés vaj", qty: 1, unit: "tk" },
          { name: "Frissen őrölt fekete bors és csipet só", qty: 0.25, unit: "tk" }
        ],
        sections: [
          {
            title: "Gyors előkészítés",
            minutes: 3,
            steps: [
              {
                heading: "Paradicsom vágása és kenyér pirítása",
                minutes: 3,
                text: "Vágd félbe a koktélparadicsomokat, aprítsd fel a snidlinget, és tedd pirítóba a teljes kiőrlésű kenyérszeleteket."
              }
            ]
          },
          {
            title: "Sonka pirítása és tojássütés",
            minutes: 7,
            steps: [
              {
                heading: "Sovány sonka és paradicsom átpirítása",
                minutes: 3,
                text: "Melegítsd fel az olívaolajat egy serpenyőben közepes lángon. Pirítsd meg a sonkaszeleteket oldalanként 1,5 perc alatt a koktélparadicsomokkal együtt, majd húzd őket a serpenyő szélére."
              },
              {
                heading: "Tükörtojások kíméletes megsütése",
                minutes: 4,
                text: "Vedd mérsékeltre a lángot, üsd bele óvatosan a négy tojást, és süsd 4 percig, amíg a fehérje megszilárdul, a sárgája pedig krémesen folyós marad."
              }
            ]
          },
          {
            title: "Tálalás snidlinggel",
            minutes: 2,
            steps: [
              {
                heading: "Fűszerezés és azonnali tálalás",
                minutes: 2,
                text: "Szórd meg a tojásokat friss snidlinggel és őrölt borssal, majd tálald forrón a ropogós kovászos pirítóssal."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       WRAPS (+2 Easy Wraps with Crispy Oven French Fries Inside)
       ====================================================================== */
    {
      id: "easy-chicken-gyros-french-fry-wrap",
      category: "wraps",
      image: "./images/wrap-chicken-gyros-fries.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 28,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Easy Chicken Gyros Wrap with Crispy Oven French Fries & Tzatziki",
        excerpt:
          "Warm whole-grain flatbread rolled Greek-street-style around golden oven-baked potato French fries, oregano chicken strips, tomato, red onion, and cool Greek yogurt tzatziki.",
        description: [
          "Authentic Greek gyros wraps always tuck a handful of hot French fries right inside the bread — and baking hand-cut potato fries at high heat with just a teaspoon of olive oil makes this street-food favourite remarkably light and diet-friendly.",
          "Combined with lean oregano-garlic chicken breast and high-protein cucumber Greek yogurt tzatziki, you get crunch, juiciness, and balanced macros in one satisfying handheld wrap."
        ],
        highlights: ["Crispy Oven Fries Inside", "High-Protein Tzatziki", "Diet-Friendly Street Classic"],
        ingredients: [
          { name: "Large whole-grain tortillas or flatbreads", qty: 2, unit: "pcs" },
          { name: "Potatoes, cut into thin 1 cm French-fry batons", qty: 260, unit: "g" },
          { name: "Chicken breast, sliced into thin gyros strips", qty: 260, unit: "g" },
          { name: "Thick 2% Greek yogurt", qty: 120, unit: "g" },
          { name: "Grated cucumber (squeezed dry) & 1 grated garlic clove", qty: 60, unit: "g" },
          { name: "Ripe tomato slices & thinly sliced red onion", qty: 120, unit: "g" },
          { name: "Dried oregano, garlic powder & sweet paprika", qty: 2, unit: "tsp" },
          { name: "Olive oil (divided for oven fries & chicken)", qty: 1, unit: "tbsp" },
          { name: "Lemon juice & sea salt", qty: 2, unit: "tsp" }
        ],
        sections: [
          {
            title: "Cut French Fries & Season Chicken",
            minutes: 8,
            steps: [
              {
                heading: "Slice potato fries and toss for the oven",
                minutes: 5,
                text: "Preheat the oven to 220 °C (430 °F). Cut potatoes into thin French-fry batons, pat dry, toss on a baking sheet with half the olive oil, paprika, and salt."
              },
              {
                heading: "Season gyros chicken strips",
                minutes: 3,
                text: "Toss the thin chicken strips with dried oregano, garlic powder, lemon juice, and a pinch of salt."
              }
            ]
          },
          {
            title: "Crisping Oven Fries & Searing Chicken",
            minutes: 16,
            steps: [
              {
                heading: "Bake French fries crisp & stir quick tzatziki",
                minutes: 10,
                text: "Bake the French fries for 16 minutes total (flipping halfway). Meanwhile, stir the Greek yogurt, squeezed grated cucumber, grated garlic, and salt into a thick tzatziki."
              },
              {
                heading: "Sear oregano gyros chicken",
                minutes: 6,
                text: "During the last 6 minutes of fry baking, sear the chicken strips in a hot skillet with the remaining olive oil until golden and lightly charred."
              }
            ]
          },
          {
            title: "Rolling the Loaded Gyros Wrap",
            minutes: 4,
            steps: [
              {
                heading: "Layer tzatziki, chicken, hot French fries, and roll",
                minutes: 4,
                text: "Warm the tortillas briefly, spread generously with cool tzatziki, pile on juicy chicken, tomato, red onion, and a generous row of crispy oven French fries, then roll tightly in parchment."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egyszerű házi csirkés gyros wrap ropogós sütőben sült hasábburgonyával és tzatzikivel",
        excerpt:
          "Görög utcai stílusú teljes kiőrlésű wrap aranybarna, sütőben sült hasábburgonyával, oregánós csirkecsíkokkal, paradicsommal, lilahagymával és hűs házi tzatzikivel töltve.",
        description: [
          "Az igazi görög gyrosból nem hiányozhat a belsejébe tekert forró sült krumpli — ha pedig a kézzel vágott hasábburgonyát bő olaj helyett forró sütőben, mindössze fél evőkanál olívaolajjal sütöd ropogósra, a kedvenc street foodod diétabarát főétellé válik.",
          "A sovány oregánós csirkemell és a fehérjedús görög joghurtos tzatziki egyszerre ad szaftosságot, ropogósságot és kiváló tápértékeket."
        ],
        highlights: ["Sült krumplival töltve", "Fehérjedús tzatziki", "Diétás street food"],
        ingredients: [
          { name: "Nagy teljes kiőrlésű tortilla lap", qty: 2, unit: "db" },
          { name: "Burgonya, vékony 1 cm-es hasábokra vágva", qty: 260, unit: "g" },
          { name: "Csirkemellfilé, vékony gyros csíkokra vágva", qty: 260, unit: "g" },
          { name: "Sűrű görög joghurt", qty: 120, unit: "g" },
          { name: "Reszelt, kinyomkodott kígyóuborka és 1 gerezd zúzott fokhagyma", qty: 60, unit: "g" },
          { name: "Érett paradicsom és vékonyra szeletelt lilahagyma", qty: 120, unit: "g" },
          { name: "Szárított oregánó, fokhagymapor és édes paprika", qty: 2, unit: "tk" },
          { name: "Olívaolaj (a krumplihoz és a csirkéhez)", qty: 1, unit: "ek" },
          { name: "Friss citromlé és tengeri só", qty: 2, unit: "tk" }
        ],
        sections: [
          {
            title: "Hasábburgonya vágása és csirke fűszerezése",
            minutes: 8,
            steps: [
              {
                heading: "Burgonya hasábolása tepsire",
                minutes: 5,
                text: "Melegítsd elő a sütőt 220 °C-ra. Vágd a burgonyát vékony hasábokra, töröld szárazra, majd sütőpapíros tepsin forgasd össze az olívaolaj felével, kevés paprikával és sóval."
              },
              {
                heading: "Gyros csirke befűszerezése",
                minutes: 3,
                text: "Forgasd össze a csirkemellcsíkokat az oregánóval, fokhagymaporral, citromlével és egy csipet sóval."
              }
            ]
          },
          {
            title: "Hasábburgonya és csirke sütése",
            minutes: 16,
            steps: [
              {
                heading: "Krumpli ropogósra sütése és tzatziki keverése",
                minutes: 10,
                text: "Süsd a hasábburgonyát összesen 16 percig (félidőben átforgatva). Közben keverd össze a görög joghurtot a kinyomkodott uborkával, fokhagymával és sóval."
              },
              {
                heading: "Oregánós csirkecsíkok lepirítása",
                minutes: 6,
                text: "A sütés utolsó 6 percében forró serpenyőben, a maradék olívaolajon pirítsd aranybarnára a fűszeres csirkecsíkokat."
              }
            ]
          },
          {
            title: "Gyros wrap feltekerése",
            minutes: 4,
            steps: [
              {
                heading: "Rétegezés a forró sült krumplival",
                minutes: 4,
                text: "Melegítsd át röviden a tortillákat, kend meg bőségesen tzatzikivel, halmozd rá a csirkét, paradicsomot, lilahagymát és egy jó adag ropogós hasábburgonyát, majd szorosan tekerd fel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "easy-loaded-french-fry-turkey-cheddar-wrap",
      category: "wraps",
      image: "./images/wrap-loaded-fries-turkey.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 25,
      prepMinutes: 7,
      defaultServings: 2,
      en: {
        title: "Easy Loaded Crispy French Fry, Seared Turkey & Smoky Yogurt Wrap",
        excerpt:
          "An easy bistro-style tortilla packed with crispy paprika oven French fries, lean seared turkey strips, melted light cheddar, crisp lettuce, and smoky yogurt sauce.",
        description: [
          "Inspired by loaded California and European bistro wraps, rolling hot oven-baked French fries directly inside a toasted tortilla alongside lean turkey breast gives unbeatable crunch without deep-fried calories.",
          "Replacing heavy mayo sauce with thick Greek yogurt whisked with smoked paprika and mustard keeps the wrap light, high in protein, and ready in 25 minutes."
        ],
        highlights: ["Loaded with Oven Fries", "1-Star Easy Wrap", "High Protein & Light Sauce"],
        ingredients: [
          { name: "Large whole-grain tortillas", qty: 2, unit: "pcs" },
          { name: "Potatoes (or frozen oven-cut fries, no oil coating), cut thin", qty: 250, unit: "g" },
          { name: "Lean turkey or chicken breast strips", qty: 240, unit: "g" },
          { name: "Grated mature cheddar cheese", qty: 40, unit: "g" },
          { name: "Thick Greek yogurt", qty: 80, unit: "g" },
          { name: "Dijon mustard & smoked paprika", qty: 1.5, unit: "tsp" },
          { name: "Shredded crisp romaine lettuce & diced pickles", qty: 80, unit: "g" },
          { name: "Olive oil & sea salt", qty: 2, unit: "tsp" }
        ],
        sections: [
          {
            title: "Prep Fries & Smoky Sauce",
            minutes: 7,
            steps: [
              {
                heading: "Get French fries into hot oven",
                minutes: 5,
                text: "Preheat oven to 220 °C (430 °F). Cut potatoes into thin French fries, toss with 1 teaspoon olive oil, smoked paprika, and salt, and spread flat on a baking sheet."
              },
              {
                heading: "Stir smoky bistro yogurt sauce",
                minutes: 2,
                text: "Stir Greek yogurt, Dijon mustard, a pinch of smoked paprika, and finely diced pickles in a small bowl."
              }
            ]
          },
          {
            title: "Crisping Fries & Turkey Sear",
            minutes: 14,
            steps: [
              {
                heading: "Bake fries golden",
                minutes: 9,
                text: "Bake the fries for 14 minutes total until crisp at the tips, turning halfway."
              },
              {
                heading: "Sear turkey strips in skillet",
                minutes: 5,
                text: "Sear the seasoned turkey breast strips in a non-stick skillet with 1 teaspoon olive oil for 5 minutes until juicy and golden."
              }
            ]
          },
          {
            title: "Wrap Assembly & Seam Toast",
            minutes: 4,
            steps: [
              {
                heading: "Roll with hot fries & cheddar and toast seam",
                minutes: 4,
                text: "Spread smoky yogurt sauce across each tortilla, layer lettuce, hot turkey, grated cheddar, and crispy French fries. Roll tightly and toast seam-side down in the dry skillet for 1 minute per side."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Egyszerű szaftos pulykás-cheddaros wrap ropogós házi sült krumplival",
        excerpt:
          "Könnyű bisztróstílusú tortilla fűszeres sütőben sült hasábburgonyával, sovány pulykamellcsíkokkal, olvadó cheddar sajttal, roppanós salátával és füstös joghurtszósszal.",
        description: [
          "A forró, sütőben ropogósra sült hasábburgonya közvetlenül a tortillába csavarva a sovány pulykamell mellé utánozhatatlan textúrát ad — bő olaj és nehéz majonéz nélkül.",
          "A füstölt paprikával, mustárral és apróra vágott csemegeuborkával kikevert görög joghurtos szósz magas fehérjetartalommal és friss ízzel fogja össze a 25 perces fogást."
        ],
        highlights: ["Ropogós sült krumplival", "1 csillagos könnyű wrap", "Könnyű joghurtos bisztrószósz"],
        ingredients: [
          { name: "Nagy teljes kiőrlésű tortilla lap", qty: 2, unit: "db" },
          { name: "Burgonya, vékony hasábokra vágva", qty: 250, unit: "g" },
          { name: "Sovány pulykamell- vagy csirkemellcsíkok", qty: 240, unit: "g" },
          { name: "Érett cheddar sajt, reszelve", qty: 40, unit: "g" },
          { name: "Sűrű görög joghurt", qty: 80, unit: "g" },
          { name: "Dijoni mustár és füstölt paprika", qty: 1.5, unit: "tk" },
          { name: "Csíkozott római saláta és kockázott csemegeuborka", qty: 80, unit: "g" },
          { name: "Olívaolaj és tengeri só", qty: 2, unit: "tk" }
        ],
        sections: [
          {
            title: "Krumpli előkészítése és bisztrószósz",
            minutes: 7,
            steps: [
              {
                heading: "Hasábburgonya betolása a sütőbe",
                minutes: 5,
                text: "Melegítsd elő a sütőt 220 °C-ra. Vágd a burgonyát vékony hasábokra, forgasd össze 1 teáskanál olívaolajjal, füstölt paprikával és sóval, majd terítsd szét tepsin."
              },
              {
                heading: "Füstös joghurtszósz kikeverése",
                minutes: 2,
                text: "Keverd el a görög joghurtot a mustárral, egy csipet füstölt paprikával és az apróra vágott csemegeuborkával."
              }
            ]
          },
          {
            title: "Sült krumpli és pulyka sütése",
            minutes: 14,
            steps: [
              {
                heading: "Hasábburgonya ropogósra sütése",
                minutes: 9,
                text: "Süsd a hasábokat összesen 14 percig félidőben megforgatva, amíg aranybarnák lesznek."
              },
              {
                heading: "Pulykacsíkok gyors lepirítása",
                minutes: 5,
                text: "Pirítsd meg az enyhén sózott pulykamellcsíkokat tapadásmentes serpenyőben 1 teáskanál olívaolajon 5 perc alatt."
              }
            ]
          },
          {
            title: "Összeállítás és pirítás",
            minutes: 4,
            steps: [
              {
                heading: "Töltés sült krumplival és kérgesítés",
                minutes: 4,
                text: "Kend meg a tortillákat a szósszal, rétegezd rá a salátát, a forró pulykát, a reszelt cheddart és a ropogós hasábburgonyát. Tekerd fel szorosan, és száraz serpenyőben pirítsd rá oldalanként 1 perc alatt."
              }
            ]
          }
        ]
      }
    }
  ];

  window.LEVIS_KITCHEN_DATA.recipes = window.LEVIS_KITCHEN_DATA.recipes.concat(extra);
})();
