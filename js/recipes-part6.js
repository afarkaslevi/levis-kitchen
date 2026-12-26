/* ==========================================================================
   Levi's kitchen — Recipe Collection Part 6 (7 Recipes)
   +3 Breakfast Dishes (incl. Oats with Honey & Blueberries)
   +4 After Workout High-Protein Recovery Shakes
   ========================================================================== */

(function () {
  var extra = [
    /* ======================================================================
       BREAKFAST (+3 Initial Dishes — plus moved Ham & Eggs = 4 Total)
       ====================================================================== */
    {
      id: "breakfast-honey-blueberry-creamy-oats",
      category: "breakfast",
      image: "./images/breakfast-oats-honey-blueberry.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 12,
      prepMinutes: 3,
      defaultServings: 2,
      en: {
        title: "Creamy Rolled Oats with Fresh Blueberries, Raw Honey & Almonds",
        excerpt:
          "Slow-simmered whole rolled oats cooked creamy with milk and a touch of cinnamon, crowned with plump wild blueberries, golden raw honey, and toasted almonds.",
        description: [
          "Whole rolled oats are rich in beta-glucan soluble fibre, releasing steady morning energy over hours without a mid-morning blood-sugar crash. Simmering them gently in a half-milk, half-water blend creates a naturally velvety porridge texture.",
          "Topping the warm bowl off the heat with antioxidant-packed fresh blueberries, unheated raw honey, and toasted sliced almonds preserves both delicate floral enzymes and satisfying crunch."
        ],
        highlights: ["Slow-Release Beta-Glucans", "Antioxidant Blueberries", "12-Minute Morning Bowl"],
        ingredients: [
          { name: "Whole rolled oats (old-fashioned)", qty: 110, unit: "g" },
          { name: "Milk (dairy 1.5% or unsweetened almond/oat milk)", qty: 260, unit: "ml" },
          { name: "Filtered water", qty: 200, unit: "ml" },
          { name: "Fresh blueberries, rinsed", qty: 140, unit: "g" },
          { name: "Raw floral honey", qty: 1.5, unit: "tbsp" },
          { name: "Sliced or chopped almonds, lightly toasted", qty: 25, unit: "g" },
          { name: "Ground Ceylon cinnamon & tiny pinch of sea salt", qty: 0.5, unit: "tsp" }
        ],
        sections: [
          {
            title: "Toast Almonds & Measure Oats",
            minutes: 3,
            steps: [
              {
                heading: "Toast almonds in dry pan and rinse berries",
                minutes: 3,
                text: "Toast the sliced almonds in a dry small saucepan over medium heat for 2 minutes until fragrant, tip onto a plate, and rinse the fresh blueberries."
              }
            ]
          },
          {
            title: "Gentle Creamy Oat Simmer",
            minutes: 7,
            steps: [
              {
                heading: "Simmer rolled oats until velvety",
                minutes: 7,
                text: "Pour the rolled oats, milk, water, cinnamon, and a tiny pinch of salt into the saucepan. Bring to a gentle bubble, lower heat, and simmer for 6 to 7 minutes, stirring often until thick and creamy."
              }
            ]
          },
          {
            title: "Blueberry & Raw Honey Finish",
            minutes: 2,
            steps: [
              {
                heading: "Spoon into bowls with blueberries and honey",
                minutes: 2,
                text: "Spoon the warm oats into bowls, scatter plump fresh blueberries and toasted almonds across the top, and finish with a golden drizzle of raw honey."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Krémes házi zabkása friss áfonyával, termelői mézzel és pirított mandulával",
        excerpt:
          "Lassú tűzön krémesre főzött teljes értékű zabpehely fahéjjal, a tetején zamatos friss áfonyával, aranyló termelői mézzel és pirított mandulával.",
        description: [
          "A nagy szemű zabpehely béta-glükán rostjai egyenletes, hosszan tartó reggeli energiát biztosítanak vércukor-ingadozás nélkül. Tej és víz keverékében kíméletesen főzve természetesen selymes, krémes állagot kap.",
          "A tűzről levéve ráhalmozott antioxidáns-gazdag friss áfonya, a hőkezeletlen termelői méz és a pirított mandula megőrzi az értékes enzimeket és kellemes roppanósságot ad minden kanálhoz."
        ],
        highlights: ["Lassú felszívódású energia", "Antioxidáns áfonyával", "12 perces reggeli"],
        ingredients: [
          { name: "Nagy szemű teljes értékű zabpehely", qty: 110, unit: "g" },
          { name: "Tej (1,5%-os vagy cukormentes mandula-/zabital)", qty: 260, unit: "ml" },
          { name: "Tisztított víz", qty: 200, unit: "ml" },
          { name: "Friss kék áfonya, megmosva", qty: 140, unit: "g" },
          { name: "Termelői virágméz", qty: 1.5, unit: "ek" },
          { name: "Szeletelt vagy durvára vágott mandula", qty: 25, unit: "g" },
          { name: "Őrölt fahéj és egy csipet tengeri só", qty: 0.5, unit: "tk" }
        ],
        sections: [
          {
            title: "Mandula pirítása és előkészítés",
            minutes: 3,
            steps: [
              {
                heading: "Mandula illatosítása és áfonya mosása",
                minutes: 3,
                text: "Pirítsd meg szárazon a mandulát egy kis lábasban 2 perc alatt, borítsd ki egy kistányérra, az áfonyát pedig öblítsd le hideg vízzel."
              }
            ]
          },
          {
            title: "Zabkása krémesre főzése",
            minutes: 7,
            steps: [
              {
                heading: "Zabpehely kíméletes főzése",
                minutes: 7,
                text: "Öntsd a lábasba a zabpelyhet, a tejet, a vizet, a fahéjat és egy csipet sót. Forrald fel, majd kis lángon, gyakran megkeverve főzd 6-7 percig, amíg sűrű és selymes lesz."
              }
            ]
          },
          {
            title: "Tálalás áfonyával és mézzel",
            minutes: 2,
            steps: [
              {
                heading: "Díszítés friss áfonyával és mézzel",
                minutes: 2,
                text: "Kanalazd a meleg zabkását tálkákba, szórd a tetejére a friss áfonyát és a pirított mandulát, végül csorgasd meg aranyló mézzel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "breakfast-avocado-cottage-sourdough-toast",
      category: "breakfast",
      image: "./images/breakfast-avocado-cottage-toast.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 10,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "Smashed Avocado, Cottage Cheese & Cherry Tomato Sourdough Toast",
        excerpt:
          "Crisp toasted whole-grain sourdough layered with lemony smashed avocado, high-protein cottage cheese, sweet cherry tomatoes, and cracked black pepper.",
        description: [
          "Pairing creamy avocado with protein-dense cottage cheese upgrades classic avocado toast into a balanced 22-gram-protein morning meal that keeps hunger away until lunch.",
          "Fermented whole-grain sourdough offers gut-friendly digestibility and crisp contrast, finished with juicy halved cherry tomatoes, flaky sea salt, and fresh lemon juice in ten minutes flat."
        ],
        highlights: ["10-Minute No-Cook Stove", "High-Protein Cottage Cheese", "Healthy Monounsaturated Fats"],
        ingredients: [
          { name: "Thick whole-grain sourdough bread slices", qty: 4, unit: "slices" },
          { name: "Ripe Hass avocado", qty: 1, unit: "pcs" },
          { name: "Light grainy cottage cheese", qty: 180, unit: "g" },
          { name: "Sweet cherry tomatoes, halved", qty: 120, unit: "g" },
          { name: "Fresh lemon juice", qty: 2, unit: "tsp" },
          { name: "Extra-virgin olive oil (optional drizzle)", qty: 1, unit: "tsp" },
          { name: "Fresh chives or micro-herbs, sea salt & black pepper", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Toast Sourdough & Smash Avocado",
            minutes: 6,
            steps: [
              {
                heading: "Toast whole-grain sourdough crisp",
                minutes: 3,
                text: "Toast the thick whole-grain sourdough slices until golden and crisp on the edges."
              },
              {
                heading: "Fork-smash avocado with lemon",
                minutes: 3,
                text: "Scoop the ripe avocado flesh into a bowl and mash coarsely with a fork along with fresh lemon juice and a pinch of sea salt, halved cherry tomatoes ready alongside."
              }
            ]
          },
          {
            title: "Layering & Seasoning",
            minutes: 4,
            steps: [
              {
                heading: "Top with avocado, cottage cheese, and tomatoes",
                minutes: 4,
                text: "Spread the lemony avocado across the warm toast, spoon creamy cottage cheese over each slice, arrange halved cherry tomatoes on top, and finish with cracked black pepper and herbs."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Avokádós-cottage cheese-es kovászos pirítós koktélparadicsommal",
        excerpt:
          "Ropogós teljes kiőrlésű kovászos pirítós citromos tört avokádóval, fehérjedús cottage cheese-zel, édes koktélparadicsommal és frissen őrölt borssal.",
        description: [
          "A krémes avokádó és a magas fehérjetartalmú cottage cheese párosítása a klasszikus avokádótoastot kiegyensúlyozott, fehérjedús reggelivé emeli, amely ebédig eltelít.",
          "A természetes kovászos teljes kiőrlésű kenyér könnyen emészthető és ropogós alapot ad, amelyre 10 perc alatt elkészül a lédús koktélparadicsomos feltét."
        ],
        highlights: ["10 perc alatt kész", "Fehérjedús cottage cheese", "Szívbarát zsírsavak"],
        ingredients: [
          { name: "Vastagabb teljes kiőrlésű kovászos kenyér", qty: 4, unit: "szelet" },
          { name: "Érett avokádó", qty: 1, unit: "db" },
          { name: "Könnyű cottage cheese", qty: 180, unit: "g" },
          { name: "Édes koktélparadicsom, félbevágva", qty: 120, unit: "g" },
          { name: "Friss citromlé", qty: 2, unit: "tk" },
          { name: "Extra szűz olívaolaj (elhagyható)", qty: 1, unit: "tk" },
          { name: "Friss snidling vagy mikrozöldek, tengeri só és bors", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Pirítás és avokádókrém",
            minutes: 6,
            steps: [
              {
                heading: "Kovászos kenyér megpirítása",
                minutes: 3,
                text: "Pirítsd aranybarnára és ropogósra a teljes kiőrlésű kovászos kenyérszeleteket."
              },
              {
                heading: "Avokádó villás összetörése citrommal",
                minutes: 3,
                text: "Kanalazd tálba az érett avokádót, törd át villával a friss citromlével és egy csipet sóval, a koktélparadicsomokat pedig vágd félbe."
              }
            ]
          },
          {
            title: "Rétegezés és tálalás",
            minutes: 4,
            steps: [
              {
                heading: "Avokádó, cottage cheese és paradicsom halmozása",
                minutes: 4,
                text: "Kend a citromos avokádót a meleg pirítósokra, kanalazd rá a cottage cheese-t, rendezd el rajta a koktélparadicsomot, és szórd meg frissen őrölt borssal."
              }
            ]
          }
        ]
      }
    },

    {
      id: "breakfast-banana-oat-greek-yogurt-pancakes",
      category: "breakfast",
      image: "./images/breakfast-banana-oat-pancakes.jpg",
      complexity: 2,
      price: 1,
      totalMinutes: 18,
      prepMinutes: 5,
      defaultServings: 2,
      en: {
        title: "Fluffy Whole-Oat & Banana Pancakes with Greek Yogurt & Berries",
        excerpt:
          "Flourless blender pancakes made purely from rolled oats, ripe banana, and pasture-raised eggs, stacked warm with thick Greek yogurt and fresh berries.",
        description: [
          "Blending rolled oats directly with ripe banana, eggs, and baking powder produces naturally sweet, golden breakfast pancakes with zero refined white flour or added white sugar.",
          "Crowned with a generous spoonful of high-protein Greek yogurt and fresh berries, it feels like a weekend brunch treat yet fits effortlessly into an everyday clean diet."
        ],
        highlights: ["Zero Refined Flour", "Naturally Fruit-Sweetened", "High Fibre & Protein"],
        ingredients: [
          { name: "Whole rolled oats", qty: 120, unit: "g" },
          { name: "Ripe medium banana, broken into pieces", qty: 1, unit: "pcs" },
          { name: "Pasture-raised large eggs", qty: 2, unit: "pcs" },
          { name: "Milk (dairy or almond/oat milk)", qty: 60, unit: "ml" },
          { name: "Baking powder & ground cinnamon", qty: 1.5, unit: "tsp" },
          { name: "Thick Greek yogurt (for topping)", qty: 100, unit: "g" },
          { name: "Fresh blueberries & raspberries", qty: 100, unit: "g" },
          { name: "Raw honey & coconut/olive oil for pan", qty: 2, unit: "tsp" }
        ],
        sections: [
          {
            title: "Quick Blender Batter",
            minutes: 5,
            steps: [
              {
                heading: "Blend oats, banana, and eggs smooth",
                minutes: 5,
                text: "Place rolled oats, ripe banana, eggs, milk, baking powder, and cinnamon into a blender. Blend for 45 seconds into a smooth batter and let rest for 2 minutes while the skillet warms."
              }
            ]
          },
          {
            title: "Golden Griddle Cooking",
            minutes: 10,
            steps: [
              {
                heading: "Cook small pancakes until bubbly and golden",
                minutes: 10,
                text: "Lightly brush a non-stick skillet over medium-low heat. Pour 3-tablespoon rounds of batter, cook for 2.5 minutes until small bubbles appear on top, then flip and cook 2 minutes per batch."
              }
            ]
          },
          {
            title: "Yogurt & Berry Stack",
            minutes: 3,
            steps: [
              {
                heading: "Stack with Greek yogurt, berries, and honey",
                minutes: 3,
                text: "Stack three warm oat pancakes per plate, spoon thick Greek yogurt onto the crown, scatter fresh berries, and finish with a light drizzle of raw honey."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Könnyű lisztmentes zabpelyhes-banános palacsinta görög joghurttal és bogyósokkal",
        excerpt:
          "Finomított liszt és cukor nélkül, tisztán zabpehelyből, érett banánból és tojásból turmixolt amerikai palacsinta sűrű görög joghurttal és friss gyümölcsökkel.",
        description: [
          "A zabpehely, érett banán és szabadtartású tojás összeturmixolásával percek alatt aranybarnára süthető, puha reggeli palacsintatészta születik fehér liszt és hozzáadott kristálycukor nélkül.",
          "A tetejére kanalazott fehérjedús görög joghurt és a friss áfonya-málna páros igazi hétvégi brunch-hangulatot hoz a rohanós hétköznap reggelekre is."
        ],
        highlights: ["Finomított liszt nélkül", "Banánnal édesítve", "Rost- és fehérjedús"],
        ingredients: [
          { name: "Zabpehely", qty: 120, unit: "g" },
          { name: "Érett banán, darabokra törve", qty: 1, unit: "db" },
          { name: "Szabadtartású nagy tojás", qty: 2, unit: "db" },
          { name: "Tej vagy növényi ital", qty: 60, unit: "ml" },
          { name: "Sütőpor és őrölt fahéj", qty: 1.5, unit: "tk" },
          { name: "Sűrű görög joghurt (a tetejére)", qty: 100, unit: "g" },
          { name: "Friss áfonya és málna", qty: 100, unit: "g" },
          { name: "Termelői méz és kevés olaj a sütéshez", qty: 2, unit: "tk" }
        ],
        sections: [
          {
            title: "Gyors turmixolt tészta",
            minutes: 5,
            steps: [
              {
                heading: "Zabpehely, banán és tojás simára turmixolása",
                minutes: 5,
                text: "Tedd a zabpelyhet, banánt, tojásokat, tejet, sütőport és fahéjat turmixgépbe. Turmixold simára 45 másodperc alatt, majd pihentesd 2 percig, amíg a serpenyő felmelegszik."
              }
            ]
          },
          {
            title: "Sütés tapadásmentes serpenyőben",
            minutes: 10,
            steps: [
              {
                heading: "Korongok aranybarnára sütése",
                minutes: 10,
                text: "Kenj ki egészen vékonyan egy tapadásmentes serpenyőt közepesen alacsony lángon. Adagolj 3 evőkanálnyi korongokat, süsd 2,5 percig a buborékok megjelenéséig, majd megfordítva még 2 percig."
              }
            ]
          },
          {
            title: "Tálalás joghurttal és gyümölcsökkel",
            minutes: 3,
            steps: [
              {
                heading: "Rétegezés görög joghurttal és bogyósokkal",
                minutes: 3,
                text: "Rendezd egymásra a meleg zabpalacsintákat, kanalazz a tetejükre sűrű görög joghurtot, szórd meg friss áfonyával és málnával, végül csorgass rá kevés mézet."
              }
            ]
          }
        ]
      }
    },

    /* ======================================================================
       AFTER WORKOUT (+4 High-Protein Recovery Shakes)
       ====================================================================== */
    {
      id: "workout-banana-peanut-butter-oat-shake",
      category: "after-workout",
      image: "./images/workout-banana-peanut-shake.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 6,
      prepMinutes: 3,
      defaultServings: 1,
      en: {
        title: "Creamy Banana, Natural Peanut Butter & Rolled Oat Protein Shake",
        excerpt:
          "A thick, velvety post-lifting shake blending frozen banana, fine rolled oats, 100% natural peanut butter, milk, and clean protein powder.",
        description: [
          "After heavy resistance training, pairing fast-absorbing banana potassium and slow-digesting rolled oats with 35+ grams of complete protein rapidly kick-starts muscle glycogen replenishment and synthesis.",
          "A spoonful of 100% roasted peanut butter adds healthy monounsaturated fats, vitamin E, and rich creaminess with zero syrups or artificial thickeners."
        ],
        highlights: ["~38g Protein", "Glycogen-Restoring Oats", "Ready in 6 Min"],
        ingredients: [
          { name: "Ripe banana (chilled or sliced & frozen)", qty: 1, unit: "pcs" },
          { name: "Milk (dairy 1.5% or unsweetened soy/almond milk)", qty: 300, unit: "ml" },
          { name: "Vanilla or unflavoured whey/plant protein powder (or 150g skyr)", qty: 30, unit: "g" },
          { name: "Fine rolled oats", qty: 35, unit: "g" },
          { name: "100% natural peanut butter", qty: 1, unit: "tbsp" },
          { name: "Ground cinnamon & tiny pinch of sea salt", qty: 0.25, unit: "tsp" }
        ],
        sections: [
          {
            title: "Measure Ingredients",
            minutes: 3,
            steps: [
              {
                heading: "Layer milk, oats, banana, and protein in blender",
                minutes: 3,
                text: "Pour the cold milk into the blender jug first so powders never clump, then add rolled oats, peeled banana, protein powder (or skyr), peanut butter, and cinnamon."
              }
            ]
          },
          {
            title: "High-Speed Blend & Pour",
            minutes: 3,
            steps: [
              {
                heading: "Blend until silky smooth and serve cold",
                minutes: 3,
                text: "Blend on high for 45 to 60 seconds until the oats are completely pulverized into a thick shake. Pour into a chilled glass and enjoy immediately after training."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Krémes banános-mogyoróvajas zabpelyhes edzés utáni fehérjeshake",
        excerpt:
          "Sűrű, selymes regeneráló turmix hűtött banánból, zabpehelyből, 100%-os földimogyoróvajból, tejből és tiszta fehérjéből.",
        description: [
          "Súlyzós edzés után a banán gyors kálium- és szénhidráttartalma a zabpehellyel és több mint 35 gramm teljes értékű fehérjével együtt gyorsan megindítja az izomglikogén visszatöltését és a regenerációt.",
          "Egy evőkanál 100%-os mogyoróvaj E-vitamint, egészséges zsírsavakat és krémes, desszertszerű állagot ad mindenféle mesterséges adalék nélkül."
        ],
        highlights: ["~38 g fehérje", "Glikogénpótló zabbal", "6 perc alatt kész"],
        ingredients: [
          { name: "Érett banán (lehűtve vagy fagyasztott karikákban)", qty: 1, unit: "db" },
          { name: "Hideg tej (1,5%-os vagy cukormentes szója-/mandulaital)", qty: 300, unit: "ml" },
          { name: "Vaníliás vagy natúr tejsavó-/növényi fehérjepor (vagy 150 g skyr)", qty: 30, unit: "g" },
          { name: "Apró szemű zabpehely", qty: 35, unit: "g" },
          { name: "100%-os földimogyoróvaj", qty: 1, unit: "ek" },
          { name: "Őrölt fahéj és apró csipet só", qty: 0.25, unit: "tk" }
        ],
        sections: [
          {
            title: "Hozzávalók kimérése",
            minutes: 3,
            steps: [
              {
                heading: "Folyadék és alapanyagok rétegezése a turmixba",
                minutes: 3,
                text: "Öntsd először a hideg tejet a turmixkehelybe, hogy a por ne tapadjon le, majd add hozzá a zabpelyhet, a banánt, a fehérjét, a mogyoróvajat és a fahéjat."
              }
            ]
          },
          {
            title: "Turmixolás és tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Selymesre turmixolás magas fokozaton",
                minutes: 3,
                text: "Turmixold magas fokozaton 45-60 másodpercig, amíg a zabpehely is teljesen krémesre őrlődik, majd töltsd pohárba."
              }
            ]
          }
        ]
      }
    },

    {
      id: "workout-wild-berry-greek-yogurt-chia-shake",
      category: "after-workout",
      image: "./images/workout-berry-yogurt-shake.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 6,
      prepMinutes: 3,
      defaultServings: 1,
      en: {
        title: "Antioxidant Forest Berry, Greek Yogurt & Chia Recovery Shake",
        excerpt:
          "Vibrant deep-berry protein shake blending mixed blackberries, blueberries, and raspberries with strained Greek yogurt, protein, and omega-3 chia seeds.",
        description: [
          "Dark forest berries supply concentrated anthocyanins shown to ease post-exercise oxidative muscle soreness, while strained Greek yogurt adds live probiotics and slow-release casein alongside whey.",
          "Chia seeds contribute plant omega-3s and soluble fibre, creating a refreshing, tart-sweet purple shake with zero refined sugar."
        ],
        highlights: ["~36g Complete Protein", "Muscle-Soothing Anthocyanins", "Probiotic Greek Yogurt"],
        ingredients: [
          { name: "Mixed forest berries (blueberries, blackberries, raspberries)", qty: 150, unit: "g" },
          { name: "Thick 2% Greek yogurt or skyr", qty: 140, unit: "g" },
          { name: "Cold milk or water", qty: 220, unit: "ml" },
          { name: "Vanilla or neutral protein powder", qty: 25, unit: "g" },
          { name: "Chia seeds", qty: 1, unit: "tbsp" },
          { name: "Raw honey (optional)", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Berry & Yogurt Prep",
            minutes: 3,
            steps: [
              {
                heading: "Combine liquid, Greek yogurt, and berries",
                minutes: 3,
                text: "Add cold milk, Greek yogurt, rinsed or frozen mixed forest berries, protein powder, chia seeds, and optional honey into the blender."
              }
            ]
          },
          {
            title: "Smooth Blend & Serve",
            minutes: 3,
            steps: [
              {
                heading: "Blend smooth and garnish with fresh berries",
                minutes: 3,
                text: "Blend on high for 45 seconds until vibrant magenta and velvety smooth, pour into a tall glass, and top with a few whole berries."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Antioxidáns erdei gyümölcsös, görög joghurtos és chiamagos regeneráló shake",
        excerpt:
          "Élénk lila edzés utáni fehérjeturmix szederrel, áfonyával, málnával, sűrű görög joghurttal és omega-3-ban gazdag chiamaggal.",
        description: [
          "A sötét bogyós gyümölcsök antociánjai segítenek mérsékelni az intenzív edzés utáni oxidatív izomfáradtságot, a görög joghurt pedig értékes probiotikumokat és kazeinfehérjét biztosít.",
          "A chiamag növényi omega-3 zsírsavai és rostjai kellemesen sűrű, frissítően gyümölcsös shake-et adnak finomított cukor nélkül."
        ],
        highlights: ["~36 g teljes fehérje", "Antioxidáns bogyósok", "Élőflórás görög joghurt"],
        ingredients: [
          { name: "Vegyes erdei bogyós gyümölcs (áfonya, szeder, málna)", qty: 150, unit: "g" },
          { name: "Sűrű 2%-os görög joghurt vagy skyr", qty: 140, unit: "g" },
          { name: "Hideg tej vagy víz", qty: 220, unit: "ml" },
          { name: "Vaníliás vagy natúr fehérjepor", qty: 25, unit: "g" },
          { name: "Chiamag", qty: 1, unit: "ek" },
          { name: "Termelői méz (elhagyható)", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Gyümölcsök és joghurt kimérése",
            minutes: 3,
            steps: [
              {
                heading: "Alapanyagok betöltése a turmixgépbe",
                minutes: 3,
                text: "Tedd a hideg tejet, a görög joghurtot, az erdei gyümölcsöket, a fehérjeport, a chiamagot és igény szerint egy teáskanál mézet a turmixkehelybe."
              }
            ]
          },
          {
            title: "Turmixolás és tálalás",
            minutes: 3,
            steps: [
              {
                heading: "Krémesre turmixolás",
                minutes: 3,
                text: "Turmixold magas fokozaton 45 másodpercig, amíg élénk bíborszínű és teljesen sima lesz, majd töltsd magas pohárba."
              }
            ]
          }
        ]
      }
    },

    {
      id: "workout-dark-cacao-espresso-almond-shake",
      category: "after-workout",
      image: "./images/workout-cacao-espresso-shake.jpg",
      complexity: 1,
      price: 1,
      totalMinutes: 6,
      prepMinutes: 3,
      defaultServings: 1,
      en: {
        title: "Chilled Espresso, Dark Cacao & Almond Protein Recovery Shake",
        excerpt:
          "An energizing morning-workout mocha shake crafted with cooled espresso, raw dark cacao powder, frozen banana, almond butter, and clean protein.",
        description: [
          "Ideal after morning training sessions before lectures or work: pairing a shot of cooled espresso with glycogen-restoring banana and dark cacao flavanols sharpens focus while accelerating carbohydrate uptake.",
          "Unsweetened cacao powder and roasted almond butter deliver magnesium — essential for normal muscle relaxation — in a rich, café-style mocha shake."
        ],
        highlights: ["Morning Workout Mocha", "Magnesium-Rich Cacao", "~35g Lean Protein"],
        ingredients: [
          { name: "Cooled espresso shot (or 60 ml strong cold brew coffee)", qty: 60, unit: "ml" },
          { name: "Unsweetened almond milk or 1.5% dairy milk", qty: 240, unit: "ml" },
          { name: "Frozen ripe banana", qty: 1, unit: "pcs" },
          { name: "Chocolate or vanilla protein powder", qty: 30, unit: "g" },
          { name: "Unsweetened raw dark cacao powder", qty: 1, unit: "tbsp" },
          { name: "Almond butter (or 15 g whole roasted almonds)", qty: 2, unit: "tsp" },
          { name: "Ice cubes & cacao nibs for garnish", qty: 3, unit: "pcs" }
        ],
        sections: [
          {
            title: "Espresso & Cacao Prep",
            minutes: 3,
            steps: [
              {
                heading: "Combine chilled espresso, milk, and cacao",
                minutes: 3,
                text: "Pour the cooled espresso and cold milk into the blender, then add the frozen banana, protein powder, raw dark cacao powder, almond butter, and ice cubes."
              }
            ]
          },
          {
            title: "Whipped Blend & Pour",
            minutes: 3,
            steps: [
              {
                heading: "Blend frothy and finish with cacao nibs",
                minutes: 3,
                text: "Blend on high speed for 45 seconds until thick, frosty, and aerated. Pour into a tumbler and scatter a pinch of crunchy cacao nibs on top."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Jeges eszpresszós, étkakaós és mandulás edzés utáni fehérjeshake",
        excerpt:
          "Reggeli edzések utáni élénkítő mokka fehérjeturmix lehűtött eszpresszóval, nyers kakaóporral, fagyasztott banánnal és mandulavajjal.",
        description: [
          "Tökéletes választás reggeli edzés után, egyetemi órák vagy munka előtt: a lehűtött eszpresszó a banán szénhidrátjaival és a nyers kakaó polifenoljaival friss fókuszt és gyors izomregenerációt ad.",
          "A cukrozatlan kakaópor és a pörkölt mandula bőséges magnéziumot biztosít az izmok normál működéséhez, miközben valódi kávéházi mokkaélményt nyújt."
        ],
        highlights: ["Reggeli edzés utánra", "Magnéziumban gazdag kakaó", "~35 g tiszta fehérje"],
        ingredients: [
          { name: "Lehűtött eszpresszó kávé", qty: 60, unit: "ml" },
          { name: "Cukormentes mandulaital vagy 1,5%-os tej", qty: 240, unit: "ml" },
          { name: "Fagyasztott érett banán", qty: 1, unit: "db" },
          { name: "Csokoládés vagy vaníliás fehérjepor", qty: 30, unit: "g" },
          { name: "Cukrozatlan holland vagy nyers kakaópor", qty: 1, unit: "ek" },
          { name: "Mandulavaj (vagy 15 g pörkölt mandula)", qty: 2, unit: "tk" },
          { name: "Jégkocka és kakaóbabtöret a tetejére", qty: 3, unit: "db" }
        ],
        sections: [
          {
            title: "Kávés-kakaós alap összeállítása",
            minutes: 3,
            steps: [
              {
                heading: "Lehűtött eszpresszó és alapanyagok kimérése",
                minutes: 3,
                text: "Öntsd a lehűtött eszpresszót és a hideg tejet a turmixgépbe, majd add hozzá a fagyasztott banánt, fehérjeport, kakaóport, mandulavajat és a jégkockákat."
              }
            ]
          },
          {
            title: "Habosra turmixolás",
            minutes: 3,
            steps: [
              {
                heading: "Turmixolás és szórás kakaóbabtörettel",
                minutes: 3,
                text: "Turmixold 45 másodpercig magas fokozaton, amíg hideg, sűrű és habos lesz, majd pohárba töltve szórd meg ropogós kakaóbabtörettel."
              }
            ]
          }
        ]
      }
    },

    {
      id: "workout-mango-spinach-ginger-skyr-shake",
      category: "after-workout",
      image: "./images/workout-mango-spinach-shake.jpg",
      complexity: 1,
      price: 2,
      totalMinutes: 7,
      prepMinutes: 4,
      defaultServings: 1,
      en: {
        title: "Tropical Mango, Baby Spinach, Fresh Ginger & Skyr Green Shake",
        excerpt:
          "A bright, refreshing emerald recovery shake blending sweet ripe mango, iron-rich baby spinach, zesty fresh ginger, high-protein skyr, and coconut water.",
        description: [
          "Coconut water naturally replenishes lost sweat electrolytes while sweet mango masks a generous handful of nutrient-dense baby spinach, creating a crisp tropical flavour rather than a grassy green drink.",
          "Blending thick Icelandic skyr (or strained Greek yogurt) with a scoop of protein and freshly grated ginger delivers 36 grams of protein plus natural anti-inflammatory gingerols."
        ],
        highlights: ["Electrolyte Coconut Water", "Anti-Inflammatory Ginger", "~36g Protein Green Shake"],
        ingredients: [
          { name: "Ripe mango chunks (fresh or frozen)", qty: 150, unit: "g" },
          { name: "Fresh baby spinach leaves", qty: 50, unit: "g" },
          { name: "Natural Icelandic skyr or 0–2% Greek yogurt", qty: 160, unit: "g" },
          { name: "Pure coconut water (unsweetened) or cold water", qty: 220, unit: "ml" },
          { name: "Vanilla or unflavoured whey/plant protein", qty: 20, unit: "g" },
          { name: "Fresh ginger root, peeled and grated", qty: 1, unit: "tsp" },
          { name: "Fresh lime juice", qty: 1, unit: "tsp" }
        ],
        sections: [
          {
            title: "Prep Mango & Fresh Ginger",
            minutes: 4,
            steps: [
              {
                heading: "Grate ginger and load spinach & mango",
                minutes: 4,
                text: "Peel and finely grate the fresh ginger. Pour coconut water into the blender, pack in the washed baby spinach, mango chunks, skyr, protein powder, ginger, and lime juice."
              }
            ]
          },
          {
            title: "Silky Green Blend",
            minutes: 3,
            steps: [
              {
                heading: "Blend until smooth pastel green",
                minutes: 3,
                text: "Blend on high for 50 seconds until not a single spinach fleck remains and the shake turns bright pastel green. Serve chilled straight away."
              }
            ]
          }
        ]
      },
      hu: {
        title: "Trópusi mangós, bébispenótos és gyömbéres magas fehérjetartalmú zöld shake",
        excerpt:
          "Üde, smaragdzöld regeneráló fehérjeturmix édes mangóval, vasban gazdag bébispenóttal, friss gyömbérrel, skyrrel és elektrolitpótló kókuszvízzel.",
        description: [
          "A természetes kókuszvíz hatékonyan pótolja az izzadással elvesztett elektrolitokat, az édes mangó pedig teljesen elrejti a maréknyi friss bébispenót ízét, így üdítő, trópusi turmix születik.",
          "A sűrű skyr (vagy görög joghurt), a fehérjepor és a frissen reszelt gyömbér kombinációja 36 gramm tiszta fehérjét és természetes gyulladáscsökkentő hatóanyagokat biztosít edzés után."
        ],
        highlights: ["Elektrolitpótló kókuszvíz", "Gyulladáscsökkentő gyömbér", "~36 g fehérjés zöld shake"],
        ingredients: [
          { name: "Érett mangókockák (friss vagy fagyasztott)", qty: 150, unit: "g" },
          { name: "Friss bébispenót", qty: 50, unit: "g" },
          { name: "Natúr skyr vagy sűrű görög joghurt", qty: 160, unit: "g" },
          { name: "Cukormentes kókuszvíz (vagy hideg víz)", qty: 220, unit: "ml" },
          { name: "Vaníliás vagy natúr fehérjepor", qty: 20, unit: "g" },
          { name: "Friss gyömbér, meghámozva és lereszelve", qty: 1, unit: "tk" },
          { name: "Friss lime-lé", qty: 1, unit: "tk" }
        ],
        sections: [
          {
            title: "Gyömbér és gyümölcs előkészítése",
            minutes: 4,
            steps: [
              {
                heading: "Gyömbér reszelése és turmix összeállítása",
                minutes: 4,
                text: "Reszeld le finomra a friss gyömbért. Öntsd a kókuszvizet a turmixgépbe, majd rétegezd rá a megmosott bébispenótot, a mangót, a skyrt, a fehérjeport, a gyömbért és a lime-levet."
              }
            ]
          },
          {
            title: "Selymesre turmixolás",
            minutes: 3,
            steps: [
              {
                heading: "Turmixolás homogén pasztellzöldre",
                minutes: 3,
                text: "Turmixold magas fokozaton 50 másodpercig, amíg a spenótlevelek teljesen eldolgozódnak és selymes, üde zöld shake-et kapsz. Hidegen fogyaszd."
              }
            ]
          }
        ]
      }
    }
  ];

  window.LEVIS_KITCHEN_DATA.recipes = window.LEVIS_KITCHEN_DATA.recipes.concat(extra);
})();
