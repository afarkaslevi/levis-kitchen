/* ==========================================================================
   Levi's kitchen — Part 2 Recipe Collection (18 Bilingual Recipes)
   - +4 Wraps
   - +4 Chicken
   - +2 Beef
   - +4 Spring Seasonal
   - +4 Summer Seasonal
   ========================================================================== */

(function () {
  "use strict";
  var extra = [
    /* ======================================================================
       +4 WRAPS
       ====================================================================== */
    {
      id: "mediterranean-tuna-white-bean-wrap",
      category: "wraps",
      image: "./images/tuna-white-bean-wrap.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 15,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Mediterranean Olive-Oil Tuna, White Bean & Wild Rocket Wrap",
        excerpt:
          "Flaked line-caught tuna tossed with creamy cannellini beans, capers, red onion slivers, lemon zest, and peppery wild rocket in a warm whole-grain tortilla.",
        description: [
          "By replacing heavy mayonnaise with gently mashed creamy cannellini beans, extra virgin olive oil, and bright lemon juice, classic tuna salad becomes far lighter, richer in soluble plant fibre, and clean on the palate.",
          "Briny capers, wafer-thin red onion slices, and peppery wild rocket cut right through the richness of the fish. Ready in fifteen minutes without turning on the oven, it is an effortless weekday staple packed with lean marine protein."
        ],
        highlights: ["15-Minute Prep", "High Protein & Fibre", "Mayo-Free"],
        ingredients: [
          { name: "Whole-grain tortillas (large)", qty: 2, unit: "pcs" },
          { name: "Tuna fillets in olive oil, drained", qty: 160, unit: "g" },
          { name: "Cooked cannellini beans, rinsed", qty: 150, unit: "g" },
          { name: "Small red onion, thinly sliced", qty: 0.5, unit: "pc" },
          { name: "Capers, rinsed & roughly chopped", qty: 1, unit: "tbsp" },
          { name: "Fresh lemon juice & grated zest", qty: 1.5, unit: "tbsp" },
          { name: "Wild rocket (arugula) leaves", qty: 50, unit: "g" },
          { name: "Fresh flat-leaf parsley, chopped", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil & black pepper", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Creamy Bean Base & Aromatics",
            minutes: 6,
            steps: [
              {
                heading: "Lightly mash half the white beans",
                minutes: 3,
                text: "Place half of the drained cannellini beans in a bowl with lemon juice, lemon zest, and olive oil, mashing lightly with a fork into a coarse lemony spread."
              },
              {
                heading: "Slice red onion & chop herbs",
                minutes: 3,
                text: "Slice the red onion paper-thin, rinse and chop the capers, and finely chop the flat-leaf parsley."
              }
            ]
          },
          {
            title: "Folding Tuna Salad & Warming Wraps",
            minutes: 5,
            steps: [
              {
                heading: "Fold in flaked tuna & whole beans",
                minutes: 3,
                text: "Gently fold the flaked tuna, remaining whole cannellini beans, capers, red onion, parsley, and cracked black pepper into the mashed bean base."
              },
              {
                heading: "Warm the tortillas",
                minutes: 2,
                text: "Warm each whole-grain tortilla in a dry skillet over medium heat for 20 seconds per side until pliable."
              }
            ]
          },
          {
            title: "Rolling & Serving",
            minutes: 4,
            steps: [
              {
                heading: "Layer with rocket & slice diagonally",
                minutes: 4,
                text: "Scatter crisp wild rocket down each tortilla, spoon the Mediterranean tuna-bean mixture generously along the centre, tuck in the ends, roll firmly, and halve."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Mediterrán tonhalas, fehérbabos és rukkolás wrap",
        excerpt:
          "Olívaolajos tonhal krémes cannellini fehérbabbal, kapribogyóval, vékony lilahagymával, citromhéjjal és borsos vadrukkolával meleg teljes kiőrlésű tortillában.",
        description: [
          "Ha a nehéz majonézt villával finoman megtört cannellini babbal, extra szűz olívaolajjal és frissen facsart citromlével váltjuk ki, a klasszikus tonhalkrém sokkal könnyedebb, rostban gazdagabb és tisztább ízű lesz.",
          "A sós kapribogyó, a leheletvékonyra szeletelt lilahagyma és a friss vadrukkola üdén ellensúlyozza a hal teltségét. Tizenöt perc alatt, sütő bekapcsolása nélkül elkészíthető, fehérjedús hétköznapi ebéd."
        ],
        highlights: ["15 perces elkészítés", "Magas fehérje és rost", "Majonézmentes"],
        ingredients: [
          { name: "Teljes kiőrlésű nagy tortilla lap", qty: 2, unit: "db" },
          { name: "Olívaolajos tonhalfilé, lecsepegtetve", qty: 160, unit: "g" },
          { name: "Főtt cannellini fehérbab, átöblítve", qty: 150, unit: "g" },
          { name: "Kis fej lilahagyma, vékonyra szeletelve", qty: 0.5, unit: "db" },
          { name: "Kapribogyó, leöblítve és durvára vágva", qty: 1, unit: "ek" },
          { name: "Friss citromlé és reszelt citromhéj", qty: 1.5, unit: "ek" },
          { name: "Friss vadrukkola", qty: 50, unit: "g" },
          { name: "Friss petrezselyemzöld, aprítva", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj és fekete bors", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Krémes babalap és zöldségek",
            minutes: 6,
            steps: [
              {
                heading: "A fehérbab felének krémesítése",
                minutes: 3,
                text: "Tedd a lecsepegtetett fehérbab felét egy tálba a citromlével, a citromhéjjal és az olívaolajjal, majd villával törd rusztikus, kenhető krémmé."
              },
              {
                heading: "A hagyma és a fűszerek aprítása",
                minutes: 3,
                text: "Szeleteld papírvékonyra a lilahagymát, vágd durvára a leöblített kapribogyót, és aprítsd fel a petrezselymet."
              }
            ]
          },
          {
            title: "Összeforgatás és tortillamelegítés",
            minutes: 5,
            steps: [
              {
                heading: "A tonhal kíméletes beleforgatása",
                minutes: 3,
                text: "Forgasd a babkrémbe a darabos tonhalat, a maradék egész fehérbabot, a kapribogyót, a lilahagymát, a petrezselymet és a frissen őrölt borsot."
              },
              {
                heading: "A tortillák átmelegítése",
                minutes: 2,
                text: "Száraz, közepesen meleg serpenyőben oldalanként 20 másodperc alatt lágyítsd meg a tortillalapokat."
              }
            ]
          },
          {
            title: "Feltekerés és tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Rétegezés rukkolával",
                minutes: 4,
                text: "Halmozd a friss rukkolát a tortillák közepére, kanalazd rá a mediterrán tonhalas-babos tölteléket, hajtsd be a széleit, tekerd fel szorosan, és srégen félbevágva tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "grilled-turkey-avocado-mustard-wrap",
      category: "wraps",
      image: "./images/turkey-avocado-wrap.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 22,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Herb-Grilled Turkey Breast, Avocado & Honey-Mustard Yoghurt Wrap",
        excerpt:
          "Tender oregano-grilled turkey breast strips rolled with creamy avocado, crisp cucumber, baby spinach, and tangy wholegrain mustard Greek yoghurt.",
        description: [
          "Lean turkey breast fillets stay remarkably juicy when sliced into thin cutlets and seared quickly with dried oregano, garlic powder, and olive oil. Paired with ripe avocado, you get an ideal balance of lean amino acids and heart-healthy monounsaturated fats.",
          "A light dressing whisked from thick Greek yoghurt, coarse wholegrain Dijon mustard, and a touch of raw honey gives classic deli warmth with a fraction of the saturated fat."
        ],
        highlights: ["Lean Poultry", "Healthy Fats", "Balanced Lunch"],
        ingredients: [
          { name: "Whole-wheat tortillas", qty: 2, unit: "pcs" },
          { name: "Turkey breast cutlets, thinly sliced", qty: 260, unit: "g" },
          { name: "Ripe avocado, thinly sliced", qty: 1, unit: "pc" },
          { name: "Thick Greek yoghurt", qty: 70, unit: "g" },
          { name: "Wholegrain Dijon mustard", qty: 1, unit: "tbsp" },
          { name: "Raw honey", qty: 0.5, unit: "tsp" },
          { name: "Baby spinach leaves", qty: 60, unit: "g" },
          { name: "Crisp cucumber, cut into matchsticks", qty: 80, unit: "g" },
          { name: "Dried oregano & olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Mustard Yoghurt & Turkey Seasoning",
            minutes: 8,
            steps: [
              {
                heading: "Whisk honey-mustard yoghurt spread",
                minutes: 4,
                text: "Combine Greek yoghurt, wholegrain mustard, honey, and a pinch of black pepper until smooth."
              },
              {
                heading: "Season turkey & slice vegetables",
                minutes: 4,
                text: "Coat the thin turkey breast strips with olive oil, oregano, and sea salt; slice cucumber into matchsticks and halve the avocado."
              }
            ]
          },
          {
            title: "Quick-Searing the Turkey Strips",
            minutes: 10,
            steps: [
              {
                heading: "Sear turkey over medium-high heat",
                minutes: 8,
                text: "Cook the seasoned turkey cutlets in a hot skillet for 3.5 to 4 minutes per side until lightly golden and cooked through without drying out."
              },
              {
                heading: "Rest & slice",
                minutes: 2,
                text: "Rest the turkey for 2 minutes on a board while warming the tortillas briefly in the pan."
              }
            ]
          },
          {
            title: "Wrapping & Toasting",
            minutes: 4,
            steps: [
              {
                heading: "Spread, layer & roll",
                minutes: 4,
                text: "Spread the mustard yoghurt across each tortilla, layer spinach, cucumber sticks, avocado slices, and warm turkey, roll tightly, and toast seam-side down for 1 minute."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Zöldfűszeres grillezett pulykamelles, avokádós és spenótos wrap",
        excerpt:
          "Oregánóval sült szaftos pulykamellcsíkok krémes avokádóval, roppanós uborkával, bébispenóttal és magos mustáros görögjoghurttal.",
        description: [
          "A sovány pulykamellfilé akkor marad igazán omlós, ha vékony szeletekben, gyorsan és magasabb hőn sütjük át oregánóval és kevés olívaolajjal. Az érett avokádóval párosítva a tiszta fehérje és a szívbarát telítetlen zsírsavak harmonikus arányát nyújtja.",
          "A sűrű görögjoghurtból, szemcsés dijoni mustárból és pár csepp mézből kevert házi öntet karakteres, pikáns ízt ad nehéz bolti szószok nélkül."
        ],
        highlights: ["Sovány szárnyas", "Egészséges zsírok", "Kiegyensúlyozott ebéd"],
        ingredients: [
          { name: "Teljes kiőrlésű tortilla lap", qty: 2, unit: "db" },
          { name: "Pulykamellfilé, vékony szeletekre vágva", qty: 260, unit: "g" },
          { name: "Érett avokádó, felszeletelve", qty: 1, unit: "db" },
          { name: "Sűrű görögjoghurt", qty: 70, unit: "g" },
          { name: "Magos dijoni mustár", qty: 1, unit: "ek" },
          { name: "Termelői méz", qty: 0.5, unit: "tk" },
          { name: "Friss bébispenót", qty: 60, unit: "g" },
          { name: "Kígyóuborka, hasábokra vágva", qty: 80, unit: "g" },
          { name: "Szárított oregánó és olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Mustáros joghurt és fűszerezés",
            minutes: 8,
            steps: [
              {
                heading: "A mézes-mustáros joghurt kikeverése",
                minutes: 4,
                text: "Keverd simára a görögjoghurtot a magos mustárral, a mézzel és egy csipet fekete borssal."
              },
              {
                heading: "A pulyka fűszerezése és a zöldségek szeletelése",
                minutes: 4,
                text: "Forgasd át a pulykaszeleteket az olívaolajjal, oregánóval és tengeri sóval; vágd hasábokra az uborkát, és szeleteld fel az avokádót."
              }
            ]
          },
          {
            title: "A pulykamell gyors megsütése",
            minutes: 10,
            steps: [
              {
                heading: "Sütés forró serpenyőben",
                minutes: 8,
                text: "Süsd a fűszeres pulykaszeleteket közepesen erős lángon oldalanként 3,5–4 percig, amíg aranybarna kérget kapnak, de belül szaftosak maradnak."
              },
              {
                heading: "Rövid pihentetés és tortillamelegítés",
                minutes: 2,
                text: "Pihentesd a húst 2 percig, közben melegítsd át röviden a tortillákat."
              }
            ]
          },
          {
            title: "Összeállítás és pirítás",
            minutes: 4,
            steps: [
              {
                heading: "Rétegezés és feltekerés",
                minutes: 4,
                text: "Kend meg a tortillákat a mustáros joghurttal, rétegezd rá a spenótot, az uborkát, az avokádót és a meleg pulykacsíkokat, tekerd fel szorosan, és pirítsd a hajtásánál 1 percig."
              }
            ]
          }
        ]
      }
    },

    {
      id: "smoky-black-bean-mango-salsa-wrap",
      category: "wraps",
      image: "./images/black-bean-mango-wrap.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 24,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Smoky Black Bean, Charred Corn & Fresh Mango Salsa Wrap",
        excerpt:
          "Cumin-simmered black beans and skillet-charred sweetcorn balanced with a bright diced mango, red pepper, lime, and coriander salsa.",
        description: [
          "Sweet, sun-ripe mango diced with crisp red bell pepper, fresh lime juice, and coriander creates an intensely refreshing salsa that lifts earthy, cumin-spiced black beans without needing cheese or sour cream.",
          "Charring sweetcorn kernels in a dry cast-iron pan adds gentle smokiness and natural crunch, turning affordable plant proteins into a colourful, fibre-rich handheld meal."
        ],
        highlights: ["100% Vegan", "High Plant Fibre", "Vitamin C Rich"],
        ingredients: [
          { name: "Whole-grain tortillas", qty: 2, unit: "pcs" },
          { name: "Cooked black beans, rinsed", qty: 240, unit: "g" },
          { name: "Sweetcorn kernels (fresh or thawed)", qty: 120, unit: "g" },
          { name: "Ripe mango, peeled & finely diced", qty: 140, unit: "g" },
          { name: "Red bell pepper, finely diced", qty: 80, unit: "g" },
          { name: "Fresh lime juice", qty: 1.5, unit: "tbsp" },
          { name: "Fresh coriander, chopped", qty: 3, unit: "tbsp" },
          { name: "Ground cumin & smoked paprika", qty: 1, unit: "tsp" },
          { name: "Crisp romaine lettuce, shredded", qty: 60, unit: "g" }
        ],
        sections: [
          {
            title: "Fresh Mango-Lime Salsa Prep",
            minutes: 10,
            steps: [
              {
                heading: "Dice mango & red pepper",
                minutes: 6,
                text: "Cut the ripe mango and red bell pepper into neat small cubes of similar size."
              },
              {
                heading: "Toss with lime & coriander",
                minutes: 4,
                text: "Mix the mango and pepper in a bowl with fresh lime juice, chopped coriander, and a pinch of flaky salt; set aside to macerate."
              }
            ]
          },
          {
            title: "Charring Corn & Warming Smoky Beans",
            minutes: 10,
            steps: [
              {
                heading: "Dry-char the sweetcorn",
                minutes: 5,
                text: "Toast the sweetcorn kernels in a dry hot skillet for 5 minutes until golden-brown flecks appear, then tip into a dish."
              },
              {
                heading: "Simmer smoky black beans",
                minutes: 5,
                text: "Warm the black beans in the same skillet with cumin, smoked paprika, and 3 tablespoons water for 5 minutes, mashing a third of the beans so they bind naturally."
              }
            ]
          },
          {
            title: "Assembly",
            minutes: 4,
            steps: [
              {
                heading: "Layer beans, corn, salsa & greens",
                minutes: 4,
                text: "Warm the tortillas, spread the smoky black beans down the middle, top with charred corn, fresh mango salsa, and crisp shredded romaine, then roll snugly."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Füstös feketebabos, pirított kukoricás wrap friss mangósalsával",
        excerpt:
          "Római köményes feketebab és száraz serpenyőben pirított édes kukorica üde, lime-os, korianderes friss mangó- és kápia paprika salsával.",
        description: [
          "Az érett mangóból, roppanós piros paprikából, friss lime-léből és korianderből kevert házi salsa élénk, gyümölcsös frissességgel emeli ki a füstölt paprikás, római köményes feketebab telt ízét — tejföl vagy nehéz szószok nélkül is szaftos marad.",
          "A forró serpenyőben enyhén megpörzsölt kukoricaszemek kellemes füstösséget és harapható textúrát adnak ennek a színes, magas rosttartalmú növényi fogásnak."
        ],
        highlights: ["100% növényi", "Magas rosttartalom", "C-vitaminban gazdag"],
        ingredients: [
          { name: "Teljes kiőrlésű tortilla lap", qty: 2, unit: "db" },
          { name: "Főtt feketebab, átöblítve", qty: 240, unit: "g" },
          { name: "Morzsolt csemegekukorica", qty: 120, unit: "g" },
          { name: "Érett mangó, meghámozva és apróra kockázva", qty: 140, unit: "g" },
          { name: "Piros kaliforniai paprika, apróra kockázva", qty: 80, unit: "g" },
          { name: "Frissen facsart lime-lé", qty: 1.5, unit: "ek" },
          { name: "Friss korianderlevél, aprítva", qty: 3, unit: "ek" },
          { name: "Őrölt római kömény és füstölt paprika", qty: 1, unit: "tk" },
          { name: "Roppanós római saláta, csíkozva", qty: 60, unit: "g" }
        ],
        sections: [
          {
            title: "A friss mangósalsa elkészítése",
            minutes: 10,
            steps: [
              {
                heading: "A mangó és a paprika felkockázása",
                minutes: 6,
                text: "Vágd az érett mangót és a piros paprikát egyforma, apró kockákra."
              },
              {
                heading: "Ízesítés lime-lével és korianderrel",
                minutes: 4,
                text: "Forgasd össze egy tálban a mangót és a paprikát a lime-lével, az aprított korianderrel és egy csipet sóval, majd hagyd összeérni."
              }
            ]
          },
          {
            title: "A kukorica pirítása és a fűszeres bab",
            minutes: 10,
            steps: [
              {
                heading: "A kukorica száraz pirítása",
                minutes: 5,
                text: "Forró, száraz serpenyőben pirítsd a kukoricaszemeket 5 percig, amíg aranybarna foltokat kapnak, majd tedd félre."
              },
              {
                heading: "A feketebab átmelegítése",
                minutes: 5,
                text: "Ugyanabban a serpenyőben melegítsd össze a feketebabot a római köménnyel, a füstölt paprikával és 3 evőkanál vízzel 5 percig; a bab harmadát nyomkodd szét, hogy krémesen összefogja a tölteléket."
              }
            ]
          },
          {
            title: "Összeállítás",
            minutes: 4,
            steps: [
              {
                heading: "Rétegezés és feltekerés",
                minutes: 4,
                text: "Melegítsd át a tortillákat, kend a közepükre a fűszeres feketebabot, szórd rá a pirított kukoricát, a friss mangósalsát és a római salátát, majd szorosan tekerd fel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "oven-baked-herb-falafel-tahini-wrap",
      category: "wraps",
      image: "./images/falafel-tahini-wrap.jpg",
      complexity: 3,
      price: 1,
      totalMinutes: 35,
      prepMinutes: 12,
      defaultServings: 2,
      en: {
        title: "Oven-Baked Herb Falafel, Crisp Cucumber & Lemon-Tahini Wrap",
        excerpt:
          "Emerald-green baked chickpea and parsley falafel patties tucked into whole-grain flatbread with tomatoes, cucumber, and silky garlic-lemon tahini.",
        description: [
          "Traditional deep-fried falafel absorbs heavy oil, whereas baking herb-packed chickpea patties brushed lightly with extra virgin olive oil yields a crisp golden exterior and vibrant green, tender interior.",
          "Wrapped warm with juicy diced tomatoes, cool cucumber, pickled red onion, and smooth lemon-tahini sauce, it offers generous plant protein, iron, and calcium from sesame."
        ],
        highlights: ["Oven-Baked Not Fried", "Plant Protein", "Sesame Calcium"],
        ingredients: [
          { name: "Whole-grain flatbreads", qty: 2, unit: "pcs" },
          { name: "Cooked chickpeas, well drained", qty: 250, unit: "g" },
          { name: "Fresh parsley & coriander leaves", qty: 45, unit: "g" },
          { name: "Rolled oat flour (or fine oats)", qty: 2, unit: "tbsp" },
          { name: "Garlic clove & ground cumin", qty: 1, unit: "tsp" },
          { name: "Light tahini paste", qty: 2, unit: "tbsp" },
          { name: "Fresh lemon juice", qty: 2, unit: "tbsp" },
          { name: "Ripe tomatoes & cucumber, diced", qty: 180, unit: "g" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Pulsing & Shaping Green Falafel",
            minutes: 12,
            steps: [
              {
                heading: "Pulse chickpeas & herbs coarsely",
                minutes: 7,
                text: "Preheat oven to 200 °C. Pulse chickpeas, parsley, coriander, garlic, cumin, oat flour, and sea salt in a processor until a coarse, bright-green mixture holds together without turning into smooth hummus."
              },
              {
                heading: "Shape six small patties",
                minutes: 5,
                text: "Shape into 6 flattened medallions on a parchment-lined baking tray and brush lightly with olive oil."
              }
            ]
          },
          {
            title: "Oven-Baking & Lemon-Tahini Sauce",
            minutes: 18,
            steps: [
              {
                heading: "Bake until crisp outside",
                minutes: 15,
                text: "Bake at 200 °C for 15 to 18 minutes, flipping halfway, until golden-crisp on both faces."
              },
              {
                heading: "Whisk tahini & dice salad",
                minutes: 3,
                text: "Whisk tahini with lemon juice and 2 tablespoons cold water until creamy; dice the tomatoes and cucumber."
              }
            ]
          },
          {
            title: "Warm Wrap Assembly",
            minutes: 5,
            steps: [
              {
                heading: "Assemble & drizzle",
                minutes: 5,
                text: "Place three warm baked falafel patties onto each warmed flatbread, spoon over diced tomato and cucumber, drizzle generously with lemon-tahini, and roll up."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sütőben sült zöldfűszeres falafel wrap uborkával és citromos tahinivel",
        excerpt:
          "Sütőben aranybarnára sült, petrezselymes-korianderes csicseriborsó-pogácsák teljes kiőrlésű lepényben paradicsommal, uborkával és selymes tahinivel.",
        description: [
          "A bő olajban sütés helyett sütőben, kevés extra szűz olívaolajjal megkenve sütjük meg a zöldfűszerekkel gazdagon dúsított falafelkorongokat, így kívül ropogósak, belül pedig smaragdzöldek és könnyűek maradnak.",
          "Lédús paradicsommal, roppanós uborkával és citromos szezámmártással feltekerve kiemelkedő növényi fehérje-, vas- és kalciumforrás."
        ],
        highlights: ["Sütőben sütve", "Növényi fehérje", "Kalciumban gazdag"],
        ingredients: [
          { name: "Teljes kiőrlésű tortilla vagy lepénykenyér", qty: 2, unit: "db" },
          { name: "Főtt csicseriborsó, alaposan lecsepegtetve", qty: 250, unit: "g" },
          { name: "Friss petrezselyem és koriander", qty: 45, unit: "g" },
          { name: "Zabpehelyliszt", qty: 2, unit: "ek" },
          { name: "Fokhagyma és őrölt római kömény", qty: 1, unit: "tk" },
          { name: "Világos tahini (szezámpaszta)", qty: 2, unit: "ek" },
          { name: "Friss citromlé", qty: 2, unit: "ek" },
          { name: "Érett paradicsom és uborka, kockázva", qty: 180, unit: "g" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A falafelmassza összeállítása és formázása",
            minutes: 12,
            steps: [
              {
                heading: "Darabos aprítás",
                minutes: 7,
                text: "Melegítsd elő a sütőt 200 °C-ra. Aprítógépben pulzálva dolgozd össze a csicseriborsót, a zöldfűszereket, a fokhagymát, a római köményt, a zablisztet és a sót formázható, szemcsés masszává."
              },
              {
                heading: "Hat lapos korong formázása",
                minutes: 5,
                text: "Formázz 6 laposabb pogácsát sütőpapíros tepsire, és kend meg vékonyan olívaolajjal."
              }
            ]
          },
          {
            title: "Sütés és citromos tahini",
            minutes: 18,
            steps: [
              {
                heading: "Aranybarnára sütés",
                minutes: 15,
                text: "Süsd 200 °C-on 15–18 percig, félidőben megfordítva, amíg mindkét oldaluk ropogós kérget kap."
              },
              {
                heading: "Mártás és zöldségek",
                minutes: 3,
                text: "Keverd krémesre a tahinit a citromlével és 2 evőkanál hideg vízzel, közben kockázd fel a paradicsomot és az uborkát."
              }
            ]
          },
          {
            title: "Összeállítás",
            minutes: 5,
            steps: [
              {
                heading: "Töltés és feltekerés",
                minutes: 5,
                text: "Helyezz három meleg falafelkorongot a meleg lepényekre, halmozd rá a friss paradicsomot és uborkát, locsold meg a citromos tahinivel, és tekerd fel."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       +4 CHICKEN DISHES
       ====================================================================== */
    {
      id: "mediterranean-olive-tomato-chicken-bake",
      category: "chicken",
      image: "./images/olive-tomato-chicken.jpg",
      complexity: 2,
      price: 2,
      totalMinutes: 35,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Mediterranean Braised Chicken with Kalamata Olives & Cherry Tomatoes",
        excerpt:
          "Pan-seared chicken breasts gently simmered with burst vine cherry tomatoes, Kalamata olives, capers, oregano, and fresh basil.",
        description: [
          "Cooking chicken breast gently in the juices of bursting cherry tomatoes and white wine or vegetable stock creates a light, lycopene-rich Mediterranean pan sauce while keeping the poultry extraordinarily moist.",
          "Pitted Kalamata olives and capers lend natural savoury depth so very little added salt is required. Serve with crusty whole-grain bread or steamed brown rice to catch every drop of the herb broth."
        ],
        highlights: ["Lycopene Rich", "Mediterranean Diet", "Gluten-Free"],
        ingredients: [
          { name: "Free-range chicken breasts", qty: 2, unit: "pcs" },
          { name: "Ripe cherry tomatoes on the vine", qty: 280, unit: "g" },
          { name: "Pitted Kalamata olives, halved", qty: 50, unit: "g" },
          { name: "Garlic cloves, thinly sliced", qty: 3, unit: "cloves" },
          { name: "Capers, rinsed", qty: 1, unit: "tbsp" },
          { name: "Low-sodium chicken stock", qty: 80, unit: "ml" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Dried oregano & fresh basil leaves", qty: 2, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Prepping Aromatics & Seasoning",
            minutes: 10,
            steps: [
              {
                heading: "Slice garlic & olives",
                minutes: 5,
                text: "Thinly slice the garlic cloves, halve the pitted Kalamata olives, and rinse the cherry tomatoes."
              },
              {
                heading: "Season chicken with oregano",
                minutes: 5,
                text: "Pat the chicken breasts dry and rub lightly with dried oregano, black pepper, and a modest pinch of sea salt."
              }
            ]
          },
          {
            title: "Golden Sear & Tomato Braise",
            minutes: 20,
            steps: [
              {
                heading: "Sear chicken golden on one side",
                minutes: 6,
                text: "Warm olive oil in a lidded skillet over medium-high heat and sear the chicken breasts for 5 to 6 minutes until golden."
              },
              {
                heading: "Blister tomatoes, garlic & olives",
                minutes: 4,
                text: "Flip the chicken, scatter sliced garlic, cherry tomatoes, olives, and capers around the pan, and cook 4 minutes until tomatoes begin to blister."
              },
              {
                heading: "Simmer gently under a lid",
                minutes: 10,
                text: "Pour in the stock, cover, and simmer on low heat for 10 minutes until the chicken is tender and tomatoes collapse into a fragrant juice."
              }
            ]
          },
          {
            title: "Fresh Basil Finish",
            minutes: 5,
            steps: [
              {
                heading: "Rest & tear fresh basil",
                minutes: 5,
                text: "Remove from heat, rest uncovered for 3 minutes so the sauce thickens slightly, tear fresh basil leaves over the top, and plate warm."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Mediterrán csirkemell kalamata olívabogyóval és koktélparadicsommal",
        excerpt:
          "Aranybarnára pirított csirkemell lédúsra sült koktélparadicsommal, kalamata olívabogyóval, kaprival, oregánóval és friss bazsalikommal párolva.",
        description: [
          "A felrepedő koktélparadicsomok és kevés alaplé szaftjában kíméletesen párolt csirkemell rendkívül omlós marad, miközben a főtt paradicsom likopintartalma kiválóan hasznosul.",
          "A magozott kalamata olívabogyó és a kapribogyó természetes, sós-umamis mélységet ad a mártásnak. Friss bazsalikommal megszórva könnyű, igazi dél-európai főétel."
        ],
        highlights: ["Likopinban gazdag", "Mediterrán étrend", "Gluténmentes"],
        ingredients: [
          { name: "Tanyasi csirkemellfilé", qty: 2, unit: "db" },
          { name: "Érett fürtös koktélparadicsom", qty: 280, unit: "g" },
          { name: "Magozott kalamata olívabogyó, félbevágva", qty: 50, unit: "g" },
          { name: "Fokhagymagerezd, vékonyra szeletelve", qty: 3, unit: "gerezd" },
          { name: "Kapribogyó, leöblítve", qty: 1, unit: "ek" },
          { name: "Sószegény szárnyasalaplé", qty: 80, unit: "ml" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Szárított oregánó és friss bazsalikomlevél", qty: 2, unit: "ek" }
        ],
        sections: [
          {
            title: "Előkészítés és fűszerezés",
            minutes: 10,
            steps: [
              {
                heading: "Fokhagyma és olíva szeletelése",
                minutes: 5,
                text: "Szeleteld vékonyra a fokhagymát, vágd félbe az olívabogyókat, és mosd meg a koktélparadicsomot."
              },
              {
                heading: "A csirke fűszerezése",
                minutes: 5,
                text: "Töröld szárazra a csirkemelleket, és dörzsöld be oregánóval, frissen őrölt borssal és kevés sóval."
              }
            ]
          },
          {
            title: "Kérgesítés és paradicsomos párolás",
            minutes: 20,
            steps: [
              {
                heading: "Elősütés aranybarnára",
                minutes: 6,
                text: "Melegítsd fel az olívaolajat egy lefedhető serpenyőben, és süsd a csirkemellek egyik oldalát 5–6 percig aranybarnára."
              },
              {
                heading: "Paradicsom és olíva hozzáadása",
                minutes: 4,
                text: "Fordítsd meg a húst, szórd mellé a fokhagymát, a paradicsomot, az olívát és a kapribogyót, majd süsd 4 percig."
              },
              {
                heading: "Kíméletes párolás fedő alatt",
                minutes: 10,
                text: "Öntsd alá az alaplevet, és lefedve, kis lángon párold 10 percig, amíg a hús szaftosan átsül, a paradicsomok pedig sűrű mártássá omlanak."
              }
            ]
          },
          {
            title: "Bazsalikomos tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Pihentetés és friss bazsalikom",
                minutes: 5,
                text: "Húzd le a tűzről, pihentesd 3 percig, majd tépkedj a tetejére friss bazsalikomleveleket, és melegen tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "herb-yogurt-chicken-skewers-bulgur",
      category: "chicken",
      image: "./images/yogurt-chicken-skewers.jpg",
      complexity: 3,
      price: 2,
      totalMinutes: 38,
      prepMinutes: 15,
      defaultServings: 2,
      en: {
        title: "Garlic-Herb Yoghurt Chicken Skewers with Grilled Courgette & Bulgur",
        excerpt:
          "Yoghurt-tenderized lemon-garlic chicken skewers charred alongside ribbons of courgette over fluffy mint-parsley whole-grain bulgur.",
        description: [
          "Lactic acid in natural Greek yoghurt gently tenderizes lean chicken breast cubes in minutes, ensuring a golden char in a hot grill pan without drying the centre.",
          "Served over nutty coarse bulgur wheat tossed with fresh mint, parsley, and lemon, alongside sweet grilled courgette rounds, it brings vibrant Levantine lightness to the home table."
        ],
        highlights: ["Yoghurt-Tenderized", "Whole-Grain Bulgur", "High Fibre"],
        ingredients: [
          { name: "Chicken breast, cut into 3 cm cubes", qty: 320, unit: "g" },
          { name: "Thick Greek yoghurt", qty: 75, unit: "g" },
          { name: "Coarse whole-grain bulgur wheat", qty: 130, unit: "g" },
          { name: "Medium green courgette (zucchini), sliced", qty: 200, unit: "g" },
          { name: "Garlic cloves, grated", qty: 2, unit: "cloves" },
          { name: "Fresh lemon juice & zest", qty: 2, unit: "tbsp" },
          { name: "Fresh mint & flat-leaf parsley, chopped", qty: 3, unit: "tbsp" },
          { name: "Ground cumin & sweet paprika", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Yoghurt Marinade & Threading Skewers",
            minutes: 15,
            steps: [
              {
                heading: "Marinate chicken in garlic-lemon yoghurt",
                minutes: 10,
                text: "Stir Greek yoghurt, grated garlic, half the lemon juice, lemon zest, cumin, paprika, and salt. Coat chicken cubes and marinate for 10 minutes."
              },
              {
                heading: "Thread skewers & slice courgette",
                minutes: 5,
                text: "Thread the chicken cubes onto 4 skewers and slice the courgette into 1 cm diagonal rounds."
              }
            ]
          },
          {
            title: "Steeping Bulgur & Grill-Pan Searing",
            minutes: 18,
            steps: [
              {
                heading: "Simmer & steep coarse bulgur",
                minutes: 6,
                text: "Pour 260 ml boiling salted water over the bulgur in a lidded pot, simmer on low for 10 minutes while grilling, then rest off heat."
              },
              {
                heading: "Grill skewers & courgette slices",
                minutes: 12,
                text: "Brush a ridged grill pan with olive oil over medium-high heat. Grill chicken skewers and courgette slices for 10 to 12 minutes, turning occasionally, until charred and cooked through."
              }
            ]
          },
          {
            title: "Herbed Bulgur Assembly",
            minutes: 5,
            steps: [
              {
                heading: "Fluff bulgur with herbs & plate",
                minutes: 5,
                text: "Fluff the bulgur with chopped mint, parsley, and remaining lemon juice, spoon onto warm plates, and top with grilled courgette and chicken skewers."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Fokhagymás-joghurtos csirkenyárs grillezett cukkinivel és bulgurral",
        excerpt:
          "Görögjoghurtban pácolt, citromos-fokhagymás sült csirkenyársak grillezett cukkinikarikákkal és mentás-petrezselymes teljes értékű bulgurral.",
        description: [
          "A natúr görögjoghurt természetes tejsavtartalma percek alatt omlóssá puhítja a csirkemellkockákat, így a forró grillserpenyőben kiszáradás nélkül kapnak enyhén pörzsölt, aranybarna kérget.",
          "A friss mentával, petrezselyemmel és citromlével fellazított, diós ízű bulgur és az édeskés grillezett cukkini könnyű, rostban gazdag köretet ad mellé."
        ],
        highlights: ["Joghurtos pác", "Teljes értékű bulgur", "Magas rosttartalom"],
        ingredients: [
          { name: "Csirkemellfilé, 3 cm-es kockákra vágva", qty: 320, unit: "g" },
          { name: "Sűrű görögjoghurt", qty: 75, unit: "g" },
          { name: "Durva szemű bulgur", qty: 130, unit: "g" },
          { name: "Közepes zsenge cukkini, szeletelve", qty: 200, unit: "g" },
          { name: "Fokhagymagerezd, finomra reszelve", qty: 2, unit: "gerezd" },
          { name: "Friss citromlé és citromhéj", qty: 2, unit: "ek" },
          { name: "Friss menta és petrezselyem, aprítva", qty: 3, unit: "ek" },
          { name: "Őrölt római kömény és édes paprika", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Joghurtos pácolás és nyársra húzás",
            minutes: 15,
            steps: [
              {
                heading: "A csirke bepácolása",
                minutes: 10,
                text: "Keverd össze a görögjoghurtot a reszelt fokhagymával, a citromlé felével, a citromhéjjal, a római köménnyel, a paprikával és sóval. Forgasd bele a csirkekockákat 10 percre."
              },
              {
                heading: "Nyársak összeállítása",
                minutes: 5,
                text: "Húzd a húst 4 nyársra, a cukkinit pedig vágd 1 cm vastag rézsútos korongokra."
              }
            ]
          },
          {
            title: "Bulgur párolása és grillezés",
            minutes: 18,
            steps: [
              {
                heading: "A bulgur puhítása",
                minutes: 6,
                text: "Öntsd fel a bulgurt 260 ml forró sós vízzel, fedd le, és kis lángon párold 10 percig, majd hagyd állni."
              },
              {
                heading: "A nyársak és a cukkini grillezése",
                minutes: 12,
                text: "Olajozz meg vékonyan egy bordázott grillserpenyőt közepesen erős lángon, és süsd a csirkenyársakat a cukkinivel együtt 10–12 percig, forgatva, amíg szép grillcsíkokat kapnak."
              }
            ]
          },
          {
            title: "Zöldfűszeres tálalás",
            minutes: 5,
            steps: [
              {
                heading: "A bulgur frissítése és tálalás",
                minutes: 5,
                text: "Forgasd a bulgurba az aprított mentát, petrezselymet és a maradék citromlevet, halmozd tányérokra, és fektesd rá a grillezett cukkinit meg a csirkenyársakat."
              }
            ]
          }
        ]
      }
    },

    {
      id: "paprika-roasted-chicken-thighs-root-veg",
      category: "chicken",
      image: "./images/paprika-chicken-roots.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 45,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Hungarian Sweet-Paprika Roasted Chicken with Carrots & Parsnips",
        excerpt:
          "One-tray roasted skinless chicken thighs rubbed with sweet Hungarian paprika and marjoram over caramelized heirloom carrots, parsnips, and red onion.",
        description: [
          "Inspired by comforting Central European Sunday roasts but lightened for everyday health, this single-tray bake rubs lean trimmed chicken thighs with noble sweet Hungarian paprika, garlic, and aromatic marjoram.",
          "As the chicken roasts, sweet carrots, earthy parsnips, and red onion wedges caramelize around it into natural sweetness without butter or heavy roux."
        ],
        highlights: ["Hungarian Heritage", "One-Tray Bake", "Beta-Carotene Rich"],
        ingredients: [
          { name: "Boneless skinless chicken thighs, trimmed", qty: 340, unit: "g" },
          { name: "Carrots, peeled & cut into batons", qty: 220, unit: "g" },
          { name: "Parsnips, peeled & cut into batons", qty: 200, unit: "g" },
          { name: "Red onion, cut into wedges", qty: 1, unit: "pc" },
          { name: "Hungarian sweet noble paprika", qty: 1.5, unit: "tsp" },
          { name: "Dried marjoram & garlic powder", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Fresh parsley & lemon wedge", qty: 2, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Cutting Roots & Paprika Rub",
            minutes: 10,
            steps: [
              {
                heading: "Cut carrots, parsnips & red onion",
                minutes: 6,
                text: "Preheat oven to 200 °C. Slice carrots and parsnips into even finger-sized batons and cut the red onion into 6 wedges."
              },
              {
                heading: "Toss in sweet paprika & marjoram",
                minutes: 4,
                text: "Spread roots on a wide baking sheet, nestle the chicken thighs among them, and coat evenly with olive oil, sweet paprika, marjoram, garlic, and sea salt."
              }
            ]
          },
          {
            title: "Oven Roasting & Caramelizing",
            minutes: 30,
            steps: [
              {
                heading: "Roast until golden & tender",
                minutes: 30,
                text: "Roast on the middle rack at 200 °C for 30 minutes, turning the root vegetables once halfway so they caramelize evenly without burning the paprika."
              }
            ]
          },
          {
            title: "Resting & Parsley Finish",
            minutes: 5,
            steps: [
              {
                heading: "Scatter fresh parsley & serve",
                minutes: 5,
                text: "Rest the tray for 4 minutes out of the oven, scatter freshly chopped parsley and a bright squeeze of lemon across the chicken and roots, and serve warm."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Édesnemes paprikás sült csirkecomb sárgarépával és paszternákkal",
        excerpt:
          "Egytepsis, majoránnás-édesnemes paprikás csirkecombfilé karamellizált sárgarépával, édeskés paszternákkal és sült lilahagymával.",
        description: [
          "A vasárnapi hazai tepsis sültek hangulatát idéző, mégis könnyed és tiszta fogás: a lehártyázott csirkecombfilét valódi magyar édesnemes paprikával, fokhagymával és illatos majoránnával dörzsöljük be.",
          "Sülés közben a hasábokra vágott sárgarépa, a paszternák és a lilahagymagerezdek természetes cukortartalma karamellizálódik, így nehéz zsiradék nélkül is telt, házias ízeket kapunk."
        ],
        highlights: ["Magyaros ízvilág", "Egytepsis sütés", "Béta-karotinban gazdag"],
        ingredients: [
          { name: "Bőr és csont nélküli csirkecombfilé, lehártyázva", qty: 340, unit: "g" },
          { name: "Sárgarépa, hasábokra vágva", qty: 220, unit: "g" },
          { name: "Paszternák, hasábokra vágva", qty: 200, unit: "g" },
          { name: "Lilahagyma, gerezdekre vágva", qty: 1, unit: "db" },
          { name: "Magyar édesnemes fűszerpaprika", qty: 1.5, unit: "tk" },
          { name: "Morzsolt majoránna és fokhagyma", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Friss petrezselyem és citromgerezd", qty: 2, unit: "ek" }
        ],
        sections: [
          {
            title: "Gyökérzöldségek és paprikás fűszerezés",
            minutes: 10,
            steps: [
              {
                heading: "A répa és paszternák felvágása",
                minutes: 6,
                text: "Melegítsd elő a sütőt 200 °C-ra. Vágd egyforma hasábokra a sárgarépát és a paszternákot, a lilahagymát pedig cikkekre."
              },
              {
                heading: "Átforgatás fűszerpaprikával és majoránnával",
                minutes: 4,
                text: "Terítsd a zöldségeket tepsire, fektesd közéjük a csirkecombfilét, és forgasd át az olívaolajjal, édesnemes paprikával, majoránnával, fokhagymával és sóval."
              }
            ]
          },
          {
            title: "Tepsis sütés",
            minutes: 30,
            steps: [
              {
                heading: "Karamellizálás a sütőben",
                minutes: 30,
                text: "Süsd 200 °C-on 30 percig, félidőben egyszer átforgatva a gyökérzöldségeket, amíg a hús szaftosra, a zöldségek pedig aranybarnára sülnek."
              }
            ]
          },
          {
            title: "Pihentetés és tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Petrezselymes frissítés",
                minutes: 5,
                text: "Pihentesd 4 percig, majd szórd meg frissen vágott petrezselyemmel, csepegtess rá kevés citromlevet, és tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "spinach-ricotta-stuffed-chicken-breast",
      category: "chicken",
      image: "./images/spinach-ricotta-chicken.jpg",
      complexity: 3,
      price: 2,
      totalMinutes: 40,
      prepMinutes: 14,
      defaultServings: 2,
      en: {
        title: "Spinach & Light Ricotta Stuffed Chicken Breast with Tomato Coulis",
        excerpt:
          "Pocketed chicken breast filled with wilted baby spinach, light whey ricotta, nutmeg, and lemon zest, baked over bright crushed tomato coulis.",
        description: [
          "Whey ricotta carries half the fat of cream cheese while delivering high-leucine dairy protein and delicate sweetness. Mixed with garlic-wilted baby spinach and freshly grated nutmeg, it keeps stuffed chicken breasts moist from the inside out.",
          "Baking the stuffed fillets directly atop a simple garlic-basil crushed tomato coulis surrounds every slice with bright acidity and Mediterranean warmth."
        ],
        highlights: ["High Protein", "Low Saturated Fat", "Calcium Rich"],
        ingredients: [
          { name: "Chicken breasts (thick fillets)", qty: 2, unit: "pcs" },
          { name: "Light ricotta cheese", qty: 90, unit: "g" },
          { name: "Fresh baby spinach", qty: 100, unit: "g" },
          { name: "Crushed San Marzano tomatoes (passata)", qty: 220, unit: "g" },
          { name: "Garlic cloves, minced", qty: 2, unit: "cloves" },
          { name: "Grated Parmigiano-Reggiano", qty: 15, unit: "g" },
          { name: "Fresh nutmeg & lemon zest", qty: 0.25, unit: "tsp" },
          { name: "Extra virgin olive oil & basil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Spinach-Ricotta Filling & Pocketing",
            minutes: 14,
            steps: [
              {
                heading: "Wilt spinach & mix with ricotta",
                minutes: 7,
                text: "Preheat oven to 195 °C. Wilt the baby spinach with half the garlic in a warm pan for 2 minutes, squeeze out excess moisture, chop, and stir into the ricotta with parmesan, nutmeg, and lemon zest."
              },
              {
                heading: "Cut pocket & stuff chicken",
                minutes: 7,
                text: "Slice a horizontal pocket into the thick side of each chicken breast without cutting all the way through, spoon in the spinach-ricotta filling, and season outside."
              }
            ]
          },
          {
            title: "Quick Sear & Tomato Coulis Bake",
            minutes: 21,
            steps: [
              {
                heading: "Sear exterior lightly",
                minutes: 5,
                text: "Sear the stuffed breasts in olive oil over medium-high heat for 2.5 minutes per side to seal in a golden crust."
              },
              {
                heading: "Bake over garlic tomato coulis",
                minutes: 16,
                text: "Pour crushed tomatoes mixed with remaining garlic and torn basil into a small baking dish, nestle the chicken on top, and bake for 16 minutes at 195 °C."
              }
            ]
          },
          {
            title: "Resting & Medallion Slicing",
            minutes: 5,
            steps: [
              {
                heading: "Rest & slice across to reveal swirl",
                minutes: 5,
                text: "Rest for 4 minutes, slice into thick medallions showing the green spinach-ricotta centre, and spoon warm tomato coulis underneath."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Spenóttal és könnyű ricottával töltött csirkemell házi paradicsommártással",
        excerpt:
          "Fokhagymás bébispenóttal, könnyű ricottával és szerecsendióval töltött szaftos csirkemell, illatos bazsalikomos paradicsommártáson sütve.",
        description: [
          "A savóból készülő könnyű ricotta töredéknyi zsírt tartalmaz a tejszínes krémsajtokhoz képest, mégis krémesen lágy és fehérjedús. A fokhagymán megfonnyasztott spenóttal és frissen reszelt szerecsendióval belülről is szaftosan tartja a csirkemellet.",
          "A bazsalikomos-fokhagymás házi paradicsomalapon megsütve minden szelet mellé üde, könnyű mártás kerül."
        ],
        highlights: ["Magas fehérje", "Alacsony zsírtartalom", "Kalciumforrás"],
        ingredients: [
          { name: "Vastagabb csirkemellfilé", qty: 2, unit: "db" },
          { name: "Könnyű ricotta sajt", qty: 90, unit: "g" },
          { name: "Friss bébispenót", qty: 100, unit: "g" },
          { name: "Hámozott, darabolt paradicsom (passata)", qty: 220, unit: "g" },
          { name: "Fokhagymagerezd, finomra aprítva", qty: 2, unit: "gerezd" },
          { name: "Reszelt parmezán", qty: 15, unit: "g" },
          { name: "Frissen reszelt szerecsendió és citromhéj", qty: 0.25, unit: "tk" },
          { name: "Extra szűz olívaolaj és bazsalikom", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Spenótos ricottatöltelék és betöltés",
            minutes: 14,
            steps: [
              {
                heading: "Spenót fonnyasztása és kikeverés",
                minutes: 7,
                text: "Melegítsd elő a sütőt 195 °C-ra. Fonnyaszd meg a spenótot a fokhagyma felével 2 perc alatt, nyomkodd ki a nedvességét, aprítsd fel, majd keverd össze a ricottával, parmezánnal, szerecsendióval és citromhéjjal."
              },
              {
                heading: "Zseb vágása és töltés",
                minutes: 7,
                text: "Vágj vízszintes zsebet a csirkemellek vastagabb oldalába úgy, hogy ne vágd át teljesen, töltsd meg a ricottás krémmel, és kívülről sózd, borsozd."
              }
            ]
          },
          {
            title: "Elősütés és paradicsomos sütés",
            minutes: 21,
            steps: [
              {
                heading: "Kérgesítés serpenyőben",
                minutes: 5,
                text: "Olívaolajon oldalanként 2,5 perc alatt süss aranybarna kérget a töltött csirkemellekre."
              },
              {
                heading: "Sütés a paradicsommártáson",
                minutes: 16,
                text: "Öntsd a maradék fokhagymával és bazsalikommal ízesített paradicsomot egy kis sütőtálba, ültesd rá a húst, és süsd 195 °C-on 16 percig."
              }
            ]
          },
          {
            title: "Pihentetés és szeletelés",
            minutes: 5,
            steps: [
              {
                heading: "Felszeletelés és tálalás",
                minutes: 5,
                text: "Pihentesd 4 percig, majd vágd vastagabb szeletekre, és a meleg paradicsommártásra fektetve tálald."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       +2 BEEF DISHES
       ====================================================================== */
    {
      id: "ginger-scallion-beef-bok-choy-stirfry",
      category: "beef",
      image: "./images/ginger-beef-bok-choy.jpg",
      complexity: 3,
      price: 3,
      totalMinutes: 28,
      prepMinutes: 12,
      defaultServings: 2,
      en: {
        title: "Ginger-Scallion Lean Beef Strips with Bok Choy & Brown Rice",
        excerpt:
          "Flash-seared lean flank steak ribbons tossed in aromatic fresh ginger, spring onions, crisp baby bok choy, and light tamari over brown rice.",
        description: [
          "Cutting lean beef flank or sirloin wafer-thin against the grain allows a 90-second flash-sear over fierce heat, keeping the meat velvety tender without heavy cornstarch batters or sugary takeaway sauces.",
          "Baby bok choy brings calcium, vitamin K, and juicy crunch, glazed lightly with grated ginger, garlic, spring onions, and reduced-sodium tamari over nutty cooked brown rice."
        ],
        highlights: ["High Iron & Zinc", "No Refined Sugar", "Crisp Greens"],
        ingredients: [
          { name: "Lean beef flank or sirloin, sliced thin against grain", qty: 260, unit: "g" },
          { name: "Baby bok choy, halved lengthwise", qty: 260, unit: "g" },
          { name: "Cooked warm brown jasmine rice", qty: 260, unit: "g" },
          { name: "Spring onions, cut into 3 cm batons", qty: 4, unit: "pcs" },
          { name: "Fresh ginger root, julienned", qty: 1.5, unit: "tbsp" },
          { name: "Garlic cloves, thinly sliced", qty: 2, unit: "cloves" },
          { name: "Reduced-sodium tamari & rice vinegar", qty: 2, unit: "tbsp" },
          { name: "Avocado oil + 0.5 tsp toasted sesame oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Thin Slicing & Aromatic Prep",
            minutes: 12,
            steps: [
              {
                heading: "Slice beef wafer-thin against the grain",
                minutes: 7,
                text: "Slice the chilled lean beef thinly across the muscle fibres and toss with 1 teaspoon tamari."
              },
              {
                heading: "Prep bok choy, ginger & spring onions",
                minutes: 5,
                text: "Rinse and halve the baby bok choy, cut spring onions into 3 cm lengths, and julienne the fresh ginger."
              }
            ]
          },
          {
            title: "High-Heat Wok Sear",
            minutes: 12,
            steps: [
              {
                heading: "Flash-sear beef strips in 90 seconds",
                minutes: 4,
                text: "Heat avocado oil in a wok or wide skillet until smoking. Sear beef ribbons in a single layer for 60 seconds untouched, toss 30 seconds, and transfer to a plate."
              },
              {
                heading: "Char bok choy with ginger & garlic",
                minutes: 8,
                text: "Toss bok choy, ginger, garlic, and white scallion parts into the hot pan for 5 minutes until stems turn crisp-tender, then return beef with remaining tamari and rice vinegar for 2 minutes."
              }
            ]
          },
          {
            title: "Plating over Brown Rice",
            minutes: 4,
            steps: [
              {
                heading: "Finish with sesame oil & green scallions",
                minutes: 4,
                text: "Off the heat, drizzle half a teaspoon of toasted sesame oil, scatter green scallion tops, and serve immediately over warm brown rice."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Gyömbéres-újhagymás sovány marhacsíkok pak choi-jal és barna rizzsel",
        excerpt:
          "Magas hőn pillanatok alatt kérgesített sovány marhacsíkok friss gyömbérrel, újhagymával és roppanós pak choi-jal, diós barna rizsen.",
        description: [
          "Ha a sovány marhahátszínt vagy lapockát rostokra merőlegesen egészen vékonyra szeleteljük, másfél percnyi forró kérgesítés alatt is vajpuha marad — cukros szószok nélkül.",
          "A kalciumban és K-vitaminban gazdag pak choi (bordáskel) roppanós frissességet ad a friss gyömbérrel, fokhagymával és kevés szójaszósszal összeforgatott hús mellé."
        ],
        highlights: ["Magas vas- és cinktartalom", "Hozzáadott cukor nélkül", "Roppanós zöldek"],
        ingredients: [
          { name: "Sovány marhahátszín, rostokra merőlegesen vékonyra vágva", qty: 260, unit: "g" },
          { name: "Bébi pak choi (bordáskel), hosszában félbevágva", qty: 260, unit: "g" },
          { name: "Főtt, meleg barna jázminrizs", qty: 260, unit: "g" },
          { name: "Újhagyma, 3 cm-es darabokra vágva", qty: 4, unit: "szál" },
          { name: "Friss gyömbér, gyufaszálra vágva", qty: 1.5, unit: "ek" },
          { name: "Fokhagymagerezd, szeletelve", qty: 2, unit: "gerezd" },
          { name: "Csökkentett sótartalmú szójaszósz és rizsecet", qty: 2, unit: "ek" },
          { name: "Olaj + 0,5 tk pirított szezámolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "Hajszálvékony szeletelés és előkészítés",
            minutes: 12,
            steps: [
              {
                heading: "A marhahús felszeletelése",
                minutes: 7,
                text: "Vágd a hűtőhideg marhahúst a rostokra merőlegesen vékony csíkokra, és forgasd össze 1 teáskanál szójaszósszal."
              },
              {
                heading: "Zöldségek előkészítése",
                minutes: 5,
                text: "Mosd meg és vágd félbe a pak choi-t, darabold fel az újhagymát, a gyömbért pedig vágd finom csíkokra."
              }
            ]
          },
          {
            title: "Magas hőfokú wokos pirítás",
            minutes: 12,
            steps: [
              {
                heading: "A marhacsíkok villámsütése",
                minutes: 4,
                text: "Forrósítsd fel az olajat füstölésig wokban vagy széles serpenyőben. Pirítsd a húst egy rétegben 60 másodpercig mozgatás nélkül, majd 30 másodperc átforgatás után szedd tányérra."
              },
              {
                heading: "A pak choi pirítása gyömbérrel",
                minutes: 8,
                text: "Dobd a forró serpenyőbe a pak choi-t, a gyömbért, a fokhagymát és az újhagyma fehér részét 5 percre, majd tedd vissza a húst a maradék szójaszósszal és rizsecettel 2 percre."
              }
            ]
          },
          {
            title: "Tálalás barna rizsen",
            minutes: 4,
            steps: [
              {
                heading: "Szezámolajos befejezés",
                minutes: 4,
                text: "A tűzről levéve csepegtesd rá a pirított szezámolajat, szórd meg a zöld újhagymaszárral, és a meleg barna rizsen azonnal tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "slow-braised-beef-root-vegetable-ragout",
      category: "beef",
      image: "./images/braised-beef-ragout.jpg",
      complexity: 4,
      price: 3,
      totalMinutes: 95,
      prepMinutes: 15,
      defaultServings: 4,
      en: {
        title: "Herb-Braised Lean Beef Chuck with Root Vegetables & Red Wine",
        excerpt:
          "Slow-simmered lean beef cubes tenderized with dry red wine, rosemary, thyme, carrots, celeriac, and tomato paste into a clean rustic stew.",
        description: [
          "Trimmed beef chuck simmered gently at a bare bubble breaks down natural collagen into a silky, joint-supporting broth without a gram of flour or butter thickening.",
          "Sweet carrots, earthy celeriac cubes, bay leaves, and fresh rosemary infuse the lean beef over an unhurried hour, yielding a deeply comforting, freezer-friendly family pot."
        ],
        highlights: ["Flourless Natural Broth", "Collagen & Iron", "Slow Comfort"],
        ingredients: [
          { name: "Lean trimmed beef chuck, cut into 3 cm cubes", qty: 550, unit: "g" },
          { name: "Carrots, thickly sliced", qty: 240, unit: "g" },
          { name: "Celeriac root, peeled & cubed", qty: 220, unit: "g" },
          { name: "Yellow onion, diced", qty: 1, unit: "pc" },
          { name: "Dry red wine", qty: 120, unit: "ml" },
          { name: "Low-sodium beef or vegetable stock", qty: 350, unit: "ml" },
          { name: "Concentrated tomato paste", qty: 1.5, unit: "tbsp" },
          { name: "Fresh rosemary, thyme & 2 bay leaves", qty: 3, unit: "sprigs" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Trimming Beef & Dicing Roots",
            minutes: 15,
            steps: [
              {
                heading: "Cube & dry the beef",
                minutes: 8,
                text: "Trim visible fat from the beef chuck, cut into 3 cm cubes, pat thoroughly dry, and season lightly with sea salt and black pepper."
              },
              {
                heading: "Chop onion, carrots & celeriac",
                minutes: 7,
                text: "Dice the onion and cut carrots and celeriac into hearty chunks that hold their shape during slow simmering."
              }
            ]
          },
          {
            title: "Browning & Red Wine Deglaze",
            minutes: 15,
            steps: [
              {
                heading: "Sear beef cubes in batches",
                minutes: 9,
                text: "Brown the beef in olive oil inside a heavy Dutch oven over medium-high heat for 8 to 9 minutes until deeply caramelized."
              },
              {
                heading: "Caramelize tomato paste & deglaze",
                minutes: 6,
                text: "Sauté onion for 3 minutes, stir in tomato paste for 1 minute, then pour in red wine to scrape up the savoury fond and reduce by half."
              }
            ]
          },
          {
            title: "Gentle Herb Braise",
            minutes: 65,
            steps: [
              {
                heading: "Simmer covered on lowest flame",
                minutes: 60,
                text: "Add stock, carrots, celeriac, rosemary, thyme, and bay leaves. Cover tightly and simmer very gently for 60 minutes until beef is fork-tender."
              },
              {
                heading: "Rest & remove herb stems",
                minutes: 5,
                text: "Discard woody herb stems and bay leaves, let rest 5 minutes for flavours to settle, and ladle into warm bowls."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Zöldfűszeres, vörösboros sovány marharagu gyökérzöldségekkel",
        excerpt:
          "Lassú tűzön vajpuhára párolt sovány marhakockák száraz vörösborral, rozmaringgal, kakukkfűvel, sárgarépával és zellergumóval.",
        description: [
          "A gondosan lehártyázott marhalapocka gyöngyöző főzés közben lisztes habarás vagy rántás nélkül is selymes, kollagénben gazdag természetes mártást ad.",
          "Az édeskés sárgarépa, a karakteres zellergumó, a babérlevél és a friss rozmaring több mint egy órán át érnek össze egy tiszta, melengető házi raguvá."
        ],
        highlights: ["Lisztmentes mártás", "Kollagén és vas", "Lassú tűzön főtt"],
        ingredients: [
          { name: "Lehártyázott sovány marhalapocka, 3 cm-es kockákban", qty: 550, unit: "g" },
          { name: "Sárgarépa, vastagabb karikákra vágva", qty: 240, unit: "g" },
          { name: "Zellergumó, meghámozva és kockázva", qty: 220, unit: "g" },
          { name: "Vöröshagyma, finomra kockázva", qty: 1, unit: "db" },
          { name: "Száraz vörösbor", qty: 120, unit: "ml" },
          { name: "Sószegény marha- vagy zöldségalaplé", qty: 350, unit: "ml" },
          { name: "Sűrített paradicsom", qty: 1.5, unit: "ek" },
          { name: "Friss rozmaring, kakukkfű és 2 babérlevél", qty: 3, unit: "ág" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A hús és a gyökérzöldségek előkészítése",
            minutes: 15,
            steps: [
              {
                heading: "A marhahús felkockázása",
                minutes: 8,
                text: "Tisztítsd meg a húst, vágd 3 cm-es kockákra, töröld teljesen szárazra, majd sózd és borsozd meg."
              },
              {
                heading: "A répa és zeller darabolása",
                minutes: 7,
                text: "Kockázd fel a hagymát, a sárgarépát és a zellergumót pedig vágd nagyobb, rusztikus darabokra."
              }
            ]
          },
          {
            title: "Kérgesítés és vörösboros felöntés",
            minutes: 15,
            steps: [
              {
                heading: "A marhakockák körbepirítása",
                minutes: 9,
                text: "Vastag aljú lábasban, olívaolajon pirítsd körbe a marhahúst 8–9 perc alatt mély aranybarnára."
              },
              {
                heading: "Paradicsompüré és boros feloldás",
                minutes: 6,
                text: "Pirítsd mellé a hagymát 3 percig, keverd hozzá a sűrített paradicsomot 1 percre, majd öntsd fel a vörösborral, és forrald a felére."
              }
            ]
          },
          {
            title: "Kíméletes zöldfűszeres párolás",
            minutes: 65,
            steps: [
              {
                heading: "Lassú főzés fedő alatt",
                minutes: 60,
                text: "Add hozzá az alaplevet, a répát, a zellert és a fűszernövényeket, majd fedő alatt, egészen kis lángon párold 60 percig vajpuhára."
              },
              {
                heading: "Pihentetés és tálalás",
                minutes: 5,
                text: "Emeld ki a fűszerágakat és a babérlevelet, pihentesd 5 percig, és mélytányérokban tálald."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       SEASONAL — 4 SPRING DISHES
       ====================================================================== */
    {
      id: "spring-pea-mint-fava-quinoa-salad",
      category: "seasonal",
      season: "spring",
      image: "./images/spring-pea-quinoa.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 25,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Spring Green Pea, Broad Bean, Fresh Mint & Feta Quinoa Bowl",
        excerpt:
          "Sweet blanched spring peas and tender broad beans tossed with warm fluffy quinoa, garden mint, lemon zest, and crumbled sheep's feta.",
        description: [
          "Early spring brings tender green legumes bursting with chlorophyll, folate, and natural sweetness. Blanching young peas and shelled broad beans for barely two minutes keeps their skins bright emerald and crisp.",
          "Folded into warm lemon-dressed quinoa with torn garden mint and a modest crumble of tangy sheep's milk feta, this bowl tastes like an open kitchen window in April."
        ],
        highlights: ["Spring Harvest", "Plant & Dairy Protein", "Gluten-Free"],
        ingredients: [
          { name: "White quinoa, rinsed", qty: 130, unit: "g" },
          { name: "Fresh or young green peas", qty: 140, unit: "g" },
          { name: "Shelled broad beans (or edamame)", qty: 120, unit: "g" },
          { name: "Sheep's milk feta cheese, crumbled", qty: 60, unit: "g" },
          { name: "Fresh mint & dill leaves, torn", qty: 3, unit: "tbsp" },
          { name: "Spring onions, finely sliced", qty: 2, unit: "pcs" },
          { name: "Unwaxed lemon (zest & juice)", qty: 1, unit: "pc" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Rinsing Quinoa & Herb Prep",
            minutes: 8,
            steps: [
              {
                heading: "Rinse quinoa & slice spring onions",
                minutes: 5,
                text: "Rinse quinoa thoroughly under cold water, slice the spring onions thinly, and grate the lemon zest."
              },
              {
                heading: "Pick fresh mint & dill",
                minutes: 3,
                text: "Pick tender mint and dill leaves from their stems and tear coarsely by hand."
              }
            ]
          },
          {
            title: "Simmering Quinoa & Blanching Spring Legumes",
            minutes: 14,
            steps: [
              {
                heading: "Simmer quinoa until fluffy",
                minutes: 11,
                text: "Cook the quinoa in 260 ml lightly salted water covered on low heat for 11 minutes."
              },
              {
                heading: "Steam-blanch peas & broad beans on top",
                minutes: 3,
                text: "Scatter the green peas and broad beans straight on top of the quinoa for the final 3 minutes under the lid so they steam emerald green."
              }
            ]
          },
          {
            title: "Lemon-Mint Toss & Feta Finish",
            minutes: 3,
            steps: [
              {
                heading: "Dress warm & crumble feta",
                minutes: 3,
                text: "Fluff everything with olive oil, lemon juice, lemon zest, spring onions, and herbs, then finish with crumbled feta."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Tavaszi zöldborsós, lóbabos és mentás quinoa fetával",
        excerpt:
          "Roppanós zsenge tavaszi zöldborsó és lóbab citromhéjas, friss mentás meleg quinoával és morzsolt juhfetával.",
        description: [
          "A kora tavaszi zöld hüvelyesek tele vannak klorofillal, folsavval és természetes édességgel. Ha a borsót és a zsenge lóbabot mindössze néhány percig gőzöljük a quinoa tetején, élénkzöldek és roppanósak maradnak.",
          "Friss kerti mentával, kaporral, citromhéjjal és kevés sós juhfetával összeforgatva igazi könnyed, áprilisi ebéd."
        ],
        highlights: ["Tavaszi szezon", "Teljes értékű fehérje", "Gluténmentes"],
        ingredients: [
          { name: "Fehér quinoa, alaposan átmosva", qty: 130, unit: "g" },
          { name: "Zsenge zöldborsó", qty: 140, unit: "g" },
          { name: "Pucolt zsenge lóbab (vagy edamame)", qty: 120, unit: "g" },
          { name: "Eredeti juhfeta, morzsolva", qty: 60, unit: "g" },
          { name: "Friss menta és kapor, tépkedve", qty: 3, unit: "ek" },
          { name: "Újhagyma, vékonyra karikázva", qty: 2, unit: "szál" },
          { name: "Kezeletlen citrom héja és leve", qty: 1, unit: "db" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "Előkészítés és zöldfűszerek",
            minutes: 8,
            steps: [
              {
                heading: "Quinoa mosása és újhagyma szeletelése",
                minutes: 5,
                text: "Öblítsd át a quinoát hideg víz alatt, karikázd fel az újhagymát, és reszeld le a citrom héját."
              },
              {
                heading: "Menta és kapor előkészítése",
                minutes: 3,
                text: "Csipkedd le és tépkedd durvára a friss menta- és kaporleveleket."
              }
            ]
          },
          {
            title: "Quinoa főzése és a borsó gőzölése",
            minutes: 14,
            steps: [
              {
                heading: "A quinoa párolása",
                minutes: 11,
                text: "Párold a quinoát 260 ml enyhén sós vízben, lefedve, kis lángon 11 percig."
              },
              {
                heading: "A borsó és bab gőzölése a tetején",
                minutes: 3,
                text: "Az utolsó 3 percre szórd a quinoa tetejére a zöldborsót és a babot a fedő alá, hogy élénkzöldre és roppanósra puhuljanak."
              }
            ]
          },
          {
            title: "Citromos-fetás befejezés",
            minutes: 3,
            steps: [
              {
                heading: "Átforgatás és tálalás",
                minutes: 3,
                text: "Lazítsd fel az olívaolajjal, citromlével, citromhéjjal, újhagymával és zöldfűszerekkel, a tetejére pedig morzsold rá a fetát."
              }
            ]
          }
        ]
      }
    },

    {
      id: "spring-radish-asparagus-new-potato-plate",
      category: "seasonal",
      season: "spring",
      image: "./images/spring-radish-potato.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 32,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Roasted Pink Radish, Green Asparagus & Herbed New Potato Warm Salad",
        excerpt:
          "Halved spring radishes and creamy baby new potatoes roasted until golden alongside green asparagus spears and a chive-caper vinaigrette.",
        description: [
          "Roasting crisp red radishes transforms their sharp peppery bite into mellow, juicy sweetness while preserving a blush-pink skin. Paired with thin-skinned spring new potatoes and green asparagus, everything cooks on a single baking tray.",
          "Tossed warm in a bright Dijon, caper, and chive olive-oil vinaigrette, this plant-based spring plate is light, grounding, and deeply aromatic."
        ],
        highlights: ["100% Plant-Based", "Single-Tray Spring", "Potassium Rich"],
        ingredients: [
          { name: "Baby spring new potatoes, halved", qty: 320, unit: "g" },
          { name: "Fresh pink radishes, trimmed & halved", qty: 180, unit: "g" },
          { name: "Green asparagus spears, cut into 5 cm pieces", qty: 200, unit: "g" },
          { name: "Fresh chives & parsley, finely chopped", qty: 3, unit: "tbsp" },
          { name: "Dijon mustard", qty: 1, unit: "tsp" },
          { name: "White wine vinegar", qty: 1, unit: "tbsp" },
          { name: "Capers, finely chopped", qty: 1, unit: "tsp" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Scrubbing Spring Produce",
            minutes: 8,
            steps: [
              {
                heading: "Halve new potatoes & radishes",
                minutes: 5,
                text: "Preheat oven to 205 °C. Scrub the thin-skinned new potatoes and radishes clean (no peeling needed) and halve them."
              },
              {
                heading: "Snap & slice asparagus",
                minutes: 3,
                text: "Snap woody bases off the green asparagus and slice spears on a diagonal."
              }
            ]
          },
          {
            title: "Two-Stage Tray Roasting",
            minutes: 20,
            steps: [
              {
                heading: "Roast potatoes & radishes first",
                minutes: 13,
                text: "Toss potatoes and radishes on a tray with half the olive oil and sea salt; roast cut-side down at 205 °C for 13 minutes."
              },
              {
                heading: "Add green asparagus spears",
                minutes: 7,
                text: "Add the asparagus pieces to the hot tray and roast 7 more minutes until crisp-tender."
              }
            ]
          },
          {
            title: "Chive-Caper Vinaigrette Toss",
            minutes: 4,
            steps: [
              {
                heading: "Dress while warm",
                minutes: 4,
                text: "Whisk remaining olive oil, white wine vinegar, Dijon mustard, capers, and chives, then fold gently through the warm roasted vegetables."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Sült retkes, zöldspárgás és petrezselymes újburgonya-saláta",
        excerpt:
          "Sütőben édeskésre sült tavaszi hónapos retek és héjas parázsburgonya zsenge zöldspárgával és snidlinges-kapris vinaigrette-tel.",
        description: [
          "A sütőben megsütött hónapos retek csípőssége lágy, szaftos édességgé szelídül, miközben megőrzi halványrózsaszín héját. A vékony héjú tavaszi újburgonyával és zöldspárgával egyetlen tepsin elkészül.",
          "Melegen átforgatva dijoni mustáros, kapribogyós és snidlinges olívaolajjal könnyű, mégis tartalmas tavaszi fogás."
        ],
        highlights: ["100% növényi", "Egytepsis tavaszi étel", "Káliumban gazdag"],
        ingredients: [
          { name: "Apró tavaszi újburgonya, félbevágva", qty: 320, unit: "g" },
          { name: "Friss hónapos retek, félbevágva", qty: 180, unit: "g" },
          { name: "Zöldspárga, 5 cm-es darabokra vágva", qty: 200, unit: "g" },
          { name: "Friss snidling és petrezselyem, aprítva", qty: 3, unit: "ek" },
          { name: "Dijoni mustár", qty: 1, unit: "tk" },
          { name: "Fehérborecet", qty: 1, unit: "ek" },
          { name: "Kapribogyó, aprítva", qty: 1, unit: "tk" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "Tavaszi zöldségek előkészítése",
            minutes: 8,
            steps: [
              {
                heading: "Újburgonya és retek darabolása",
                minutes: 5,
                text: "Melegítsd elő a sütőt 205 °C-ra. Mosd meg alaposan a vékony héjú újburgonyát és a retket, majd vágd félbe őket."
              },
              {
                heading: "A spárga előkészítése",
                minutes: 3,
                text: "Törd le a spárga fás végeit, és vágd rézsútos darabokra."
              }
            ]
          },
          {
            title: "Kétlépcsős tepsis sütés",
            minutes: 20,
            steps: [
              {
                heading: "A burgonya és a retek elősütése",
                minutes: 13,
                text: "Forgasd össze a burgonyát és a retket az olívaolaj felével és sóval, majd vágott felükkel lefelé süsd 13 percig."
              },
              {
                heading: "A zöldspárga hozzáadása",
                minutes: 7,
                text: "Szórd melléjük a spárgát, és süsd további 7 percig, amíg roppanósra sül."
              }
            ]
          },
          {
            title: "Snidlinges öntet és tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Meleg átforgatás",
                minutes: 4,
                text: "Keverd össze a maradék olívaolajat a fehérborecettel, mustárral, kaprival és snidlinggel, majd forgasd össze a meleg sült zöldségekkel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "spring-wild-garlic-spinach-soup",
      category: "seasonal",
      season: "spring",
      image: "./images/spring-wild-garlic-soup.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 26,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Velvety Wild Garlic & Baby Spinach Soup with Toasted Seeds",
        excerpt:
          "Foraged woodland wild garlic leaves and baby spinach blended with tender potato and vegetable stock into a vibrant emerald soup.",
        description: [
          "Across Hungarian woodlands in March and April, wild garlic (medvehagyma) carpets the forest floor with gentle garlicky perfume. Wilting the leaves only in the final ninety seconds of cooking preserves both their vivid green chlorophyll and delicate aroma.",
          "A single diced potato gives natural velvety body without heavy cream, crowned with crunchy toasted sunflower and pumpkin seeds."
        ],
        highlights: ["Hungarian Spring Classic", "Dairy-Free Velouté", "Antioxidant Greens"],
        ingredients: [
          { name: "Fresh wild garlic leaves (medvehagyma), washed", qty: 100, unit: "g" },
          { name: "Fresh baby spinach leaves", qty: 120, unit: "g" },
          { name: "Floury potato, peeled & finely cubed", qty: 160, unit: "g" },
          { name: "Shallot or spring onion, chopped", qty: 1, unit: "pc" },
          { name: "Low-sodium vegetable stock", qty: 550, unit: "ml" },
          { name: "Sunflower & pumpkin seeds, toasted", qty: 2, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Fresh lemon juice & nutmeg", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Washing Greens & Dicing Potato",
            minutes: 8,
            steps: [
              {
                heading: "Rinse wild garlic & spinach",
                minutes: 4,
                text: "Rinse the wild garlic and baby spinach leaves in cool water and shake dry; remove any thick stems."
              },
              {
                heading: "Finely cube potato & shallot",
                minutes: 4,
                text: "Cut the potato into small 1 cm cubes so it cooks rapidly, and chop the shallot."
              }
            ]
          },
          {
            title: "Simmering Base & Flash-Wilting Greens",
            minutes: 14,
            steps: [
              {
                heading: "Simmer potato in stock",
                minutes: 12,
                text: "Soften shallot in olive oil for 2 minutes, add potato cubes and vegetable stock, and simmer covered for 10 minutes until tender."
              },
              {
                heading: "Wilt wild garlic & spinach briefly",
                minutes: 2,
                text: "Stir in the wild garlic and spinach leaves for just 90 seconds until bright emerald and wilted, then remove immediately from heat."
              }
            ]
          },
          {
            title: "Blending & Seed Garnish",
            minutes: 4,
            steps: [
              {
                heading: "Purée smooth & scatter toasted seeds",
                minutes: 4,
                text: "Blend until silky smooth with a pinch of nutmeg and lemon juice, ladle into warm bowls, and top with toasted seeds."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Selymes medvehagymás-spenótos krémleves pirított magvakkal",
        excerpt:
          "Tavaszi erdei medvehagymából és zsenge bébispenótból készült smaragdzöld, tejszínmentes krémleves pirított tök- és napraforgómaggal.",
        description: [
          "Márciusban és áprilisban a friss medvehagyma a magyar tavasz egyik legkedvesebb kincse. Ha a leveleket csak az utolsó másfél percben fonnyasztjuk a levesalapba, megőrzik élénk smaragdzöld színüket és finom aromájukat.",
          "Tejszín vagy liszt helyett egyetlen apróra kockázott burgonya ad bársonyos testet a levesnek, a tetején ropogósra pirított magvakkal."
        ],
        highlights: ["Magyar tavaszi kedvenc", "Tejmentes krémleves", "Klorofillban gazdag"],
        ingredients: [
          { name: "Friss medvehagymalevél, megmosva", qty: 100, unit: "g" },
          { name: "Friss bébispenót", qty: 120, unit: "g" },
          { name: "Főzni való burgonya, apróra kockázva", qty: 160, unit: "g" },
          { name: "Salotta vagy újhagyma, aprítva", qty: 1, unit: "db" },
          { name: "Sószegény zöldségalaplé", qty: 550, unit: "ml" },
          { name: "Pirított tökmag és napraforgómag", qty: 2, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Friss citromlé és szerecsendió", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Levelek mosása és burgonya kockázása",
            minutes: 8,
            steps: [
              {
                heading: "A medvehagyma és spenót átmosása",
                minutes: 4,
                text: "Mosd meg alaposan a medvehagymát és a bébispenótot, csepegtesd le, a vastagabb szárakat csípd le."
              },
              {
                heading: "A burgonya apró felkockázása",
                minutes: 4,
                text: "Vágd 1 cm-es apró kockákra a burgonyát és aprítsd fel a hagymát."
              }
            ]
          },
          {
            title: "Alap főzése és gyors fonnyasztás",
            minutes: 14,
            steps: [
              {
                heading: "A burgonya puhára főzése",
                minutes: 12,
                text: "Fonnyaszd a hagymát olívaolajon 2 percig, add hozzá a burgonyát és az alaplevet, majd főzd 10 percig."
              },
              {
                heading: "A zöld levelek rövid hőkezelése",
                minutes: 2,
                text: "Forgasd bele a medvehagymát és a spenótot mindössze 90 másodpercre, majd azonnal húzd le a tűzről."
              }
            ]
          },
          {
            title: "Turmixolás és tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Selymesítés és magvak",
                minutes: 4,
                text: "Turmixold teljesen simára csipet szerecsendióval és pár csepp citromlével, majd pirított magvakkal megszórva tálald."
              }
            ]
          }
        ]
      }
    },

    {
      id: "spring-artichoke-lemon-herb-baked-cod",
      category: "seasonal",
      season: "spring",
      image: "./images/spring-artichoke-cod.jpg",
      complexity: 3,
      price: 3,
      totalMinutes: 34,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Lemon-Dill Baked White Fish with Baby Artichokes & Shaved Fennel",
        excerpt:
          "Flaky Atlantic cod loin baked gently over shaved spring fennel, tender artichoke hearts, lemon slices, and fresh dill.",
        description: [
          "Delicate white cod loin pairs effortlessly with the subtle anise sweetness of young spring fennel bulbs and tender artichoke hearts rich in prebiotic inulin fibre.",
          "Roasting the fennel and artichokes first before resting the fish on top for a brief twelve-minute bake ensures every component finishes at peak tenderness."
        ],
        highlights: ["Lean Marine Protein", "Prebiotic Fibre", "Light Spring Supper"],
        ingredients: [
          { name: "Thick cod loin fillets (skinless)", qty: 2, unit: "pcs" },
          { name: "Fresh fennel bulb, thinly sliced", qty: 1, unit: "pc" },
          { name: "Marinated or steamed artichoke hearts, quartered", qty: 160, unit: "g" },
          { name: "Unwaxed lemon, thinly sliced + juice", qty: 1, unit: "pc" },
          { name: "Fresh dill fronds, chopped", qty: 2, unit: "tbsp" },
          { name: "Dry white wine or vegetable stock", qty: 60, unit: "ml" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Fennel seeds & flaky sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Shaving Fennel & Prepping Artichokes",
            minutes: 10,
            steps: [
              {
                heading: "Slice fennel bulb thinly",
                minutes: 6,
                text: "Preheat oven to 200 °C. Trim the fennel bulb, reserve feathery fronds, and slice the bulb thinly."
              },
              {
                heading: "Quarter artichoke hearts",
                minutes: 4,
                text: "Quarter the artichoke hearts and toss in a baking dish with sliced fennel, 1 tablespoon olive oil, and stock."
              }
            ]
          },
          {
            title: "Two-Step Oven Bake",
            minutes: 20,
            steps: [
              {
                heading: "Soften fennel & artichokes",
                minutes: 8,
                text: "Roast the fennel and artichokes for 8 minutes at 200 °C until fragrant and beginning to soften."
              },
              {
                heading: "Nestle cod fillets on top",
                minutes: 12,
                text: "Lay seasoned cod fillets over the warm vegetables, top with thin lemon slices and remaining olive oil, and bake 12 minutes until opaque and flaky."
              }
            ]
          },
          {
            title: "Fresh Dill Finish",
            minutes: 4,
            steps: [
              {
                heading: "Scatter fresh dill & serve",
                minutes: 4,
                text: "Spoon the aromatic lemony pan juices over the flaky cod, scatter fresh dill and fennel fronds, and serve immediately."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Citromos-kapros sült tőkehal zsenge articsókával és édesköménnyel",
        excerpt:
          "Omlós fehér húsú tőkehalfilé vékonyra szeletelt tavaszi édesköményen és zsenge articsókaszíveken, citromkarikákkal és friss kaporral sütve.",
        description: [
          "A hófehér, sovány tőkehalfilé kiválóan harmonizál a tavaszi édesköménygumó enyhe ánizsos édességével és a prebiotikus rostokban gazdag articsókaszívvel.",
          "Az édeskömény és az articsóka rövid elősütése után a halnak mindössze tizenkét percre van szüksége a sütőben, hogy szaftos, lemezesre omló maradjon."
        ],
        highlights: ["Sovány tengeri fehérje", "Prebiotikus rostok", "Könnyű tavaszi vacsora"],
        ingredients: [
          { name: "Vastagabb tőkehalfilé", qty: 2, unit: "db" },
          { name: "Friss édesköménygumó, vékonyra szeletelve", qty: 1, unit: "db" },
          { name: "Zsenge articsókaszív, negyedelve", qty: 160, unit: "g" },
          { name: "Kezeletlen citrom, karikázva + leve", qty: 1, unit: "db" },
          { name: "Friss kapor, aprítva", qty: 2, unit: "ek" },
          { name: "Zöldségalaplé vagy száraz fehérbor", qty: 60, unit: "ml" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Tengeri só és frissen őrölt bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Édeskömény és articsóka előkészítése",
            minutes: 10,
            steps: [
              {
                heading: "Az édeskömény vékony felszeletelése",
                minutes: 6,
                text: "Melegítsd elő a sütőt 200 °C-ra. Tisztítsd meg az édesköményt, tedd félre a zöldjét, a gumót pedig vágd vékony szeletekre."
              },
              {
                heading: "Összeforgatás sütőtálban",
                minutes: 4,
                text: "Negyedeld az articsókát, és forgasd össze sütőtálban az édesköménnyel, 1 evőkanál olívaolajjal és az alaplével."
              }
            ]
          },
          {
            title: "Kétlépcsős sütés",
            minutes: 20,
            steps: [
              {
                heading: "A zöldségágy elősütése",
                minutes: 8,
                text: "Süsd a zöldségeket 8 percig 200 °C-on, amíg illatosra puhulnak."
              },
              {
                heading: "A tőkehal rásütése",
                minutes: 12,
                text: "Fektesd a sózott tőkehalfiléket a zöldségekre, fedd be vékony citromkarikákkal, csepegtesd meg olívaolajjal, és süsd 12 percig omlósra."
              }
            ]
          },
          {
            title: "Kapros tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Friss kaporral megszórva",
                minutes: 4,
                text: "Kanalazd a citromos szaftot a halra, szórd meg friss kaporral, és azonnal tálald."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       SEASONAL — 4 SUMMER DISHES
       ====================================================================== */
    {
      id: "summer-heirloom-tomato-peach-mozzarella-salad",
      category: "seasonal",
      season: "summer",
      image: "./images/summer-tomato-peach.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 18,
      prepMinutes: 10,
      defaultServings: 2,
      en: {
        title: "Heirloom Tomato, Grilled Ripe Peach, Basil & Light Mozzarella Plate",
        excerpt:
          "Sun-warmed garden tomatoes and lightly charred summer peach wedges arranged with torn buffalo mozzarella, sweet basil, and aged balsamic.",
        description: [
          "Mid-summer garden tomatoes share natural aromatic compounds with ripe yellow peaches. Touching peach wedges briefly to a hot grill pan caramelizes their juice without softening their flesh.",
          "Dressed solely with cold-pressed olive oil, flaky sea salt, garden basil leaves, and torn mozzarella, this effortless plate celebrates July and August produce in purest form."
        ],
        highlights: ["Peak Summer Produce", "Rich in Lycopene", "Under 20 Minutes"],
        ingredients: [
          { name: "Ripe heirloom or garden tomatoes, thickly sliced", qty: 320, unit: "g" },
          { name: "Firm-ripe yellow summer peaches, cut into wedges", qty: 2, unit: "pcs" },
          { name: "Fresh light mozzarella ball, torn", qty: 125, unit: "g" },
          { name: "Fresh sweet basil leaves", qty: 20, unit: "g" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" },
          { name: "Aged balsamic vinegar", qty: 1, unit: "tsp" },
          { name: "Toasted pine nuts or almonds", qty: 1, unit: "tbsp" },
          { name: "Flaky sea salt & cracked black pepper", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Slicing Sun-Ripened Fruit",
            minutes: 8,
            steps: [
              {
                heading: "Slice heirloom tomatoes & peaches",
                minutes: 8,
                text: "Cut the tomatoes into thick slabs and slice the ripe peaches into neat wedges; sprinkle tomatoes lightly with flaky salt."
              }
            ]
          },
          {
            title: "Brief Grill-Pan Kiss on Peaches",
            minutes: 6,
            steps: [
              {
                heading: "Sear peach wedges 90 seconds per side",
                minutes: 6,
                text: "Heat a lightly oiled grill pan over high heat and sear peach wedges for 90 seconds per cut side just until golden grill marks appear."
              }
            ]
          },
          {
            title: "Platter Composition",
            minutes: 4,
            steps: [
              {
                heading: "Arrange with torn mozzarella & basil",
                minutes: 4,
                text: "Overlap tomatoes and warm grilled peaches on a wide platter, tuck in torn mozzarella and basil leaves, scatter pine nuts, and drizzle olive oil and balsamic."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Színes kerti paradicsom, grillezett őszibarack és bazsalikom könnyű mozzarellával",
        excerpt:
          "Napérlelte nyári paradicsomszeletek és enyhén meggrillezett őszibarackgerezdek tépkedett mozzarellával, friss bazsalikommal és balzsamecettel.",
        description: [
          "A júliusi-augusztusi napérlelte kerti paradicsom természetes savassága lenyűgözően harmonizál a forró serpenyőben pillanatok alatt karamellizált, lédús sárga húsú őszibarackkal.",
          "Hidegen sajtolt olívaolajjal, friss bazsalikomlevelekkel, tépkedett könnyű mozzarellával és pirított fenyőmaggal húsz perc alatt kész a nyár legtisztább íze."
        ],
        highlights: ["Nyári csúcsszezon", "Likopinban gazdag", "20 perc alatt kész"],
        ingredients: [
          { name: "Érett, színes kerti paradicsom, vastagra szeletelve", qty: 320, unit: "g" },
          { name: "Érett, de feszes sárga őszibarack, gerezdekre vágva", qty: 2, unit: "db" },
          { name: "Könnyű friss mozzarella golyó, tépkedve", qty: 125, unit: "g" },
          { name: "Friss bazsalikomlevél", qty: 20, unit: "g" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" },
          { name: "Érlelt balzsamecet", qty: 1, unit: "tk" },
          { name: "Pirított fenyőmag vagy mandula", qty: 1, unit: "ek" },
          { name: "Pelyhes tengeri só és bors", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Paradicsom és barack felszeletelése",
            minutes: 8,
            steps: [
              {
                heading: "Gerezdelés és enyhe sózás",
                minutes: 8,
                text: "Vágd vastag szeletekre a paradicsomokat, az őszibarackokat pedig gerezdekre; a paradicsomot finoman sózd meg."
              }
            ]
          },
          {
            title: "Az őszibarack rövid grillezése",
            minutes: 6,
            steps: [
              {
                heading: "Karamellizálás forró grillserpenyőben",
                minutes: 6,
                text: "Forró grillserpenyőben süsd a barackgerezdek vágott oldalait 90-90 másodpercig, amíg szép grillcsíkokat kapnak."
              }
            ]
          },
          {
            title: "Tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Elrendezés mozzarellával és bazsalikommal",
                minutes: 4,
                text: "Rendezd tálra a paradicsomot és a langyos barackot, tépkedd közé a mozzarellát és a bazsalikomot, szórd meg magvakkal, és locsold meg olívaolajjal."
              }
            ]
          }
        ]
      }
    },

    {
      id: "summer-chilled-andalusian-tomato-gazpacho",
      category: "seasonal",
      season: "summer",
      image: "./images/summer-gazpacho.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 20,
      prepMinutes: 15,
      defaultServings: 2,
      en: {
        title: "Chilled Andalusian Garden Tomato, Cucumber & Sweet Pepper Gazpacho",
        excerpt:
          "No-cook raw summer tomatoes, cucumber, red pepper, sherry vinegar, and cold-pressed olive oil emulsified into a refreshing chilled soup.",
        description: [
          "On sweltering summer afternoons when lighting the stove feels unthinkable, classic Andalusian gazpacho turns raw peak-harvest vegetables into a silky, hydrating cold soup preserving 100% of heat-sensitive vitamin C.",
          "Emulsifying fruity extra virgin olive oil into strained ripe tomatoes, peeled cucumber, and sweet red pepper produces natural velvet richness with zero dairy."
        ],
        highlights: ["Raw Vitamin C", "Zero Stove Heat", "100% Vegan"],
        ingredients: [
          { name: "Very ripe summer plum tomatoes, cored", qty: 550, unit: "g" },
          { name: "Crisp cucumber, peeled & seeded", qty: 150, unit: "g" },
          { name: "Sweet red bell pepper, seeded", qty: 100, unit: "g" },
          { name: "Small garlic clove", qty: 0.5, unit: "clove" },
          { name: "Sherry vinegar (or red wine vinegar)", qty: 1, unit: "tbsp" },
          { name: "Fruity extra virgin olive oil", qty: 2, unit: "tbsp" },
          { name: "Fine diced cucumber & pepper garnish", qty: 40, unit: "g" },
          { name: "Sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Chopping & Salting Summer Vegetables",
            minutes: 10,
            steps: [
              {
                heading: "Roughly chop & reserve fine garnish",
                minutes: 7,
                text: "Cut a small spoonful of cucumber and red pepper into tiny jewel-like cubes for garnish, then roughly chop remaining tomatoes, cucumber, and pepper."
              },
              {
                heading: "Macerate with salt & sherry vinegar",
                minutes: 3,
                text: "Toss chopped vegetables with garlic, sherry vinegar, and sea salt for 3 minutes to draw out sweet juices."
              }
            ]
          },
          {
            title: "High-Speed Emulsification",
            minutes: 5,
            steps: [
              {
                heading: "Blend smooth while streaming olive oil",
                minutes: 5,
                text: "Blend on high for 2 minutes until completely velvety, streaming in the extra virgin olive oil slowly so it emulsifies into a coral-orange cream."
              }
            ]
          },
          {
            title: "Quick Ice-Bath Chill & Bowl Service",
            minutes: 5,
            steps: [
              {
                heading: "Serve chilled with crisp vegetable confetti",
                minutes: 5,
                text: "Chill briefly over an ice bowl (or refrigerate ahead), ladle into cooled ceramic bowls, and top with the finely diced cucumber, pepper, and a drop of olive oil."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Behűtött andalúz kerti paradicsomos-uborkás gazpacho",
        excerpt:
          "Főzés nélkül készült, selymesre turmixolt nyári hideg zöldségleves napérlelte paradicsomból, kígyóuborkából, kápia paprikából és olívaolajból.",
        description: [
          "Forró nyári napokon, amikor a tűzhely bekapcsolására gondolni sem szeretnénk, a klasszikus andalúz gazpacho nyers, zamatos zöldségekből varázsol hűsítő levest, megőrizve a hőérzékeny C-vitamint.",
          "A gyümölcsös extra szűz olívaolaj a turmixolás során természetes emulziót képez az érett paradicsommal és uborkával, így tejtermék nélkül is bársonyosan krémes lesz."
        ],
        highlights: ["Nyers C-vitamin", "Főzés nélkül", "100% növényi"],
        ingredients: [
          { name: "Nagyon érett nyári paradicsom, kimagozva", qty: 550, unit: "g" },
          { name: "Kígyóuborka, meghámozva", qty: 150, unit: "g" },
          { name: "Édes kápia paprika, kicsumázva", qty: 100, unit: "g" },
          { name: "Kis gerezd fokhagyma", qty: 0.5, unit: "gerezd" },
          { name: "Sherry- vagy vörösborecet", qty: 1, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 2, unit: "ek" },
          { name: "Finomra kockázott uborka és paprika a tetejére", qty: 40, unit: "g" },
          { name: "Tengeri só", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Zöldségek darabolása és sózása",
            minutes: 10,
            steps: [
              {
                heading: "Apró betét félretétele és darabolás",
                minutes: 7,
                text: "Vágj apró kockákra egy kevés uborkát és paprikát a díszítéshez, a többi zöldséget pedig darabold nagyobb kockákra."
              },
              {
                heading: "Rövid érlelés ecettel és sóval",
                minutes: 3,
                text: "Forgasd össze a zöldségeket a fokhagymával, az ecettel és a sóval 3 percre, hogy levet engedjenek."
              }
            ]
          },
          {
            title: "Krémesre turmixolás",
            minutes: 5,
            steps: [
              {
                heading: "Emulgeálás olívaolajjal",
                minutes: 5,
                text: "Turmixold magas fokozaton 2 percig teljesen selymesre, közben vékony sugárban csurgatva hozzá az extra szűz olívaolajat."
              }
            ]
          },
          {
            title: "Hűtés és tálalás",
            minutes: 5,
            steps: [
              {
                heading: "Tálalás roppanós zöldségkockákkal",
                minutes: 5,
                text: "Hűtsd le alaposan, merd hideg kerámiatálkákba, és szórd a tetejére az apróra kockázott uborkát és paprikát."
              }
            ]
          }
        ]
      }
    },

    {
      id: "summer-grilled-zucchini-eggplant-millet-platter",
      category: "seasonal",
      season: "summer",
      image: "./images/summer-zucchini-millet.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 30,
      prepMinutes: 8,
      defaultServings: 2,
      en: {
        title: "Chargrilled Courgette, Aubergine & Lemon-Herb Millet Summer Platter",
        excerpt:
          "Ribbons of chargrilled summer courgette and silky aubergine draped over fluffy golden millet tossed with mint, basil, toasted almonds, and lemon.",
        description: [
          "Golden hulled millet is an alkaline, gluten-free ancient grain rich in silica and iron that cooks up light and airy in fifteen minutes — an ideal summer canvas for smoky grilled vegetables.",
          "Slicing courgette and aubergine lengthwise into thin planks allows rapid chargrilling with minimal olive oil, finished with fresh garden herbs and crunchy toasted almonds."
        ],
        highlights: ["Gluten-Free Millet", "100% Plant-Based", "Light Summer Grill"],
        ingredients: [
          { name: "Hulled golden millet, rinsed", qty: 130, unit: "g" },
          { name: "Small aubergine (eggplant), sliced lengthwise 7 mm", qty: 200, unit: "g" },
          { name: "Green & yellow courgettes, sliced lengthwise", qty: 220, unit: "g" },
          { name: "Fresh mint & basil leaves, chopped", qty: 3, unit: "tbsp" },
          { name: "Flaked almonds, toasted", qty: 2, unit: "tbsp" },
          { name: "Fresh lemon juice & zest", qty: 1.5, unit: "tbsp" },
          { name: "Garlic clove, infused in olive oil", qty: 1, unit: "clove" },
          { name: "Extra virgin olive oil", qty: 1.5, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Slicing Summer Ribbons",
            minutes: 8,
            steps: [
              {
                heading: "Slice aubergine & courgette planks",
                minutes: 5,
                text: "Cut the aubergine and courgettes lengthwise into thin, even 7 mm ribbons."
              },
              {
                heading: "Brush lightly with garlic oil",
                minutes: 3,
                text: "Stir grated garlic into olive oil and brush lightly over the vegetable planks."
              }
            ]
          },
          {
            title: "Simmering Millet & Chargrilling",
            minutes: 17,
            steps: [
              {
                heading: "Cook fluffy golden millet",
                minutes: 15,
                text: "Simmer rinsed millet in 280 ml salted water covered on low heat for 15 minutes until tender and dry."
              },
              {
                heading: "Chargrill vegetable ribbons",
                minutes: 2,
                text: "Meanwhile, sear the aubergine and courgette ribbons in a hot grill pan in batches for 2.5 minutes per side until tender and striped."
              }
            ]
          },
          {
            title: "Herb-Almond Platter Assembly",
            minutes: 5,
            steps: [
              {
                heading: "Toss millet with citrus & drape ribbons",
                minutes: 5,
                text: "Fluff millet with lemon juice, zest, and chopped herbs, spread onto a platter, drape grilled ribbons over top, and scatter toasted almonds."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Grillezett cukkini és padlizsán citromos-zöldfűszeres kölessel",
        excerpt:
          "Vékony szalagokra vágott, füstösre grillezett nyári cukkini és padlizsán pergős, citromos-mentás aranykölesen, pirított mandulával.",
        description: [
          "A hántolt köles könnyen emészthető, lúgosító és gluténmentes ősi gabona, amely tizenöt perc alatt pergősre fő — tökéletes alap a nyári grillzöldségekhez.",
          "A hosszában vékonyra szeletelt padlizsán és cukkini minimális olívaolajjal is selymesre sül a forró grillserpenyőben, friss kerti fűszerekkel és mandulával megszórva."
        ],
        highlights: ["Gluténmentes köles", "100% növényi", "Könnyű nyári grill"],
        ingredients: [
          { name: "Hántolt köles, alaposan átöblítve", qty: 130, unit: "g" },
          { name: "Kisebb padlizsán, hosszában 7 mm-esre szeletelve", qty: 200, unit: "g" },
          { name: "Zsenge cukkini, hosszában szeletelve", qty: 220, unit: "g" },
          { name: "Friss menta és bazsalikom, aprítva", qty: 3, unit: "ek" },
          { name: "Pirított szeletelt mandula", qty: 2, unit: "ek" },
          { name: "Friss citromlé és citromhéj", qty: 1.5, unit: "ek" },
          { name: "Fokhagymagerezd, reszelve", qty: 1, unit: "gerezd" },
          { name: "Extra szűz olívaolaj", qty: 1.5, unit: "ek" }
        ],
        sections: [
          {
            title: "Zöldségszalagok előkészítése",
            minutes: 8,
            steps: [
              {
                heading: "A padlizsán és cukkini felszeletelése",
                minutes: 5,
                text: "Vágd a padlizsánt és a cukkinit hosszában vékony, egyenletes, 7 mm-es lapokra."
              },
              {
                heading: "Fokhagymás olajos megkenés",
                minutes: 3,
                text: "Keverd a reszelt fokhagymát az olívaolajba, és vékonyan kend meg vele a zöldségeket."
              }
            ]
          },
          {
            title: "Köles főzése és grillezés",
            minutes: 17,
            steps: [
              {
                heading: "A köles pergősre párolása",
                minutes: 15,
                text: "Főzd az átmosott kölest 280 ml enyhén sós vízben, lefedve, kis lángon 15 percig."
              },
              {
                heading: "A zöldséglapok grillezése",
                minutes: 2,
                text: "Közben forró grillserpenyőben oldalanként 2,5 perc alatt süsd csíkosra és puhára a padlizsán- és cukkiniszalagokat."
              }
            ]
          },
          {
            title: "Tálalás mandulával",
            minutes: 5,
            steps: [
              {
                heading: "Citromos lazítás és rétegezés",
                minutes: 5,
                text: "Forgasd a kölesbe a citromlevet, a citromhéjat és a zöldfűszereket, terítsd tálra, halmozd rá a grillzöldségeket, és szórd meg pirított mandulával."
              }
            ]
          }
        ]
      }
    },

    {
      id: "summer-watermelon-cucumber-mint-feta-salad",
      category: "seasonal",
      season: "summer",
      image: "./images/summer-watermelon-feta.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 15,
      prepMinutes: 12,
      defaultServings: 2,
      en: {
        title: "Crisp Watermelon, English Cucumber, Mint & Kalamata Feta Salad",
        excerpt:
          "Chilled ruby watermelon cubes paired with crunchy cucumber, sheep's feta, Kalamata olives, garden mint, and fresh lime.",
        description: [
          "Sweet, lycopene-rich chilled watermelon contains over 90% structured hydration, making it an extraordinary counterbalance to briny sheep's feta and Kalamata olives on hot August evenings.",
          "Dressed immediately before serving with cold-pressed olive oil and fresh lime juice rather than vinegar, every cube remains crisp and jewel-bright."
        ],
        highlights: ["Hydrating Summer", "15-Minute No-Cook", "Gluten-Free"],
        ingredients: [
          { name: "Chilled seedless watermelon, cubed 2.5 cm", qty: 380, unit: "g" },
          { name: "English cucumber, cubed", qty: 160, unit: "g" },
          { name: "Sheep's milk feta cheese, broken into chunks", qty: 75, unit: "g" },
          { name: "Pitted Kalamata olives, halved", qty: 35, unit: "g" },
          { name: "Fresh mint leaves, torn", qty: 15, unit: "g" },
          { name: "Fresh lime juice", qty: 1, unit: "tbsp" },
          { name: "Extra virgin olive oil", qty: 1, unit: "tbsp" },
          { name: "Toasted pumpkin seeds", qty: 1, unit: "tbsp" }
        ],
        sections: [
          {
            title: "Cubing Chilled Melon & Cucumber",
            minutes: 10,
            steps: [
              {
                heading: "Cut uniform chilled cubes",
                minutes: 10,
                text: "Cut the chilled watermelon rind away and slice the flesh and crisp cucumber into neat bite-sized cubes; blot excess melon juice gently."
              }
            ]
          },
          {
            title: "Lime & Mint Dressing",
            minutes: 3,
            steps: [
              {
                heading: "Halve olives & tear mint",
                minutes: 3,
                text: "Halve the Kalamata olives, tear the fresh mint leaves right before serving, and squeeze fresh lime juice."
              }
            ]
          },
          {
            title: "Gentle Platter Toss",
            minutes: 2,
            steps: [
              {
                heading: "Compose without bruising feta",
                minutes: 2,
                text: "Arrange watermelon and cucumber on a chilled plate, scatter olives, torn mint, chunks of feta, and pumpkin seeds, and finish with lime and olive oil."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Hűsítő görögdinnye-, uborka- és mentasaláta fetával és olívával",
        excerpt:
          "Jéghideg, roppanós görögdinnyekockák kígyóuborkával, sós juhfetával, kalamata olívabogyóval, friss mentával és lime-lével.",
        description: [
          "A likopinban gazdag, lédús nyári görögdinnye természetes édessége és magas víztartalma páratlanul frissítő kontrasztot alkot a sós juhfetával és a kalamata olívával a legmelegebb augusztusi napokon.",
          "Közvetlenül tálalás előtt, friss lime-lével és hidegen sajtolt olívaolajjal meglocsolva minden kocka roppanós marad."
        ],
        highlights: ["Hidratáló nyári fogás", "15 perc, főzés nélkül", "Gluténmentes"],
        ingredients: [
          { name: "Behűtött görögdinnyehús, 2,5 cm-es kockákban", qty: 380, unit: "g" },
          { name: "Kígyóuborka, felkockázva", qty: 160, unit: "g" },
          { name: "Juhfeta sajt, nagyobb darabokra törve", qty: 75, unit: "g" },
          { name: "Magozott kalamata olívabogyó, felezve", qty: 35, unit: "g" },
          { name: "Friss mentalevél, tépkedve", qty: 15, unit: "g" },
          { name: "Frissen facsart lime-lé", qty: 1, unit: "ek" },
          { name: "Extra szűz olívaolaj", qty: 1, unit: "ek" },
          { name: "Pirított tökmag", qty: 1, unit: "ek" }
        ],
        sections: [
          {
            title: "A dinnye és az uborka darabolása",
            minutes: 10,
            steps: [
              {
                heading: "Egyforma hűs kockák vágása",
                minutes: 10,
                text: "Kockázd fel a behűtött görögdinnyét és az uborkát falatnyi darabokra."
              }
            ]
          },
          {
            title: "Frissítők előkészítése",
            minutes: 3,
            steps: [
              {
                heading: "Olíva felezése és menta tépkedése",
                minutes: 3,
                text: "Vágd félbe az olívabogyókat, tépkedd el a friss mentaleveleket, és facsard ki a lime levét."
              }
            ]
          },
          {
            title: "Kíméletes tálalás",
            minutes: 2,
            steps: [
              {
                heading: "Összeállítás közvetlenül tálaláskor",
                minutes: 2,
                text: "Rendezd hűtött tálra a dinnyét és az uborkát, szórd rá az olívát, a fetát, a mentát és a tökmagot, végül locsold meg lime-lével és olívaolajjal."
              }
            ]
          }
        ]
      }
    }
  ];

  window.LEVIS_KITCHEN_DATA.recipes = window.LEVIS_KITCHEN_DATA.recipes.concat(extra);
})();
