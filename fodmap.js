// FODMAP reference data, keyed by ingredient name (must match names in recipes.js).
// lim: approximate low-FODMAP amount PER SERVE, in unit u. lim 0 = high FODMAP at normal serves.
// g:   the FODMAP group(s) that become a problem above the limit.
// These figures are approximations based on published low-FODMAP guidance.
// Values get re-tested and change, so check the Monash University FODMAP app for current numbers.
window.FODMAP_GROUPS = ["fructans", "GOS", "lactose", "fructose", "mannitol", "sorbitol"];

window.FODMAP = {
  // Protein
  "firm tofu": { lim: 170, u: "g", g: ["GOS"], note: "Firm or extra-firm only. Silken tofu is high in GOS." },
  "tempeh": { lim: 100, u: "g", g: ["GOS"] },
  "canned chickpeas": { lim: 42, u: "g", g: ["GOS"], note: "Drain and rinse well. Canned is much lower than home-cooked dried chickpeas." },
  "canned lentils": { lim: 46, u: "g", g: ["GOS"], note: "Drain and rinse well." },
  "dried red lentils": { lim: 0, g: ["GOS"] },
  "canned black beans": { lim: 0, g: ["GOS"] },
  "edamame": { lim: 90, u: "g", g: ["GOS"], note: "Weight is for shelled beans." },

  // Nuts & seeds
  "walnuts": { lim: 30, u: "g", g: ["fructans"] },
  "peanuts": { lim: 32, u: "g", g: ["GOS"] },
  "almonds": { lim: 12, u: "g", g: ["GOS"] },
  "pecans": { lim: 20, u: "g", g: ["fructans"] },
  "macadamias": { lim: 40, u: "g", g: ["GOS"] },
  "pine nuts": { lim: 14, u: "g", g: ["fructans"] },
  "cashews": { lim: 0, g: ["GOS", "fructans"] },
  "peanut butter": { lim: 2, u: "tbsp", g: ["GOS"], note: "Choose one with no added inulin." },
  "tahini": { lim: 2, u: "tbsp", g: ["fructans"], note: "Hulled tahini." },
  "desiccated coconut": { lim: 30, u: "g", g: ["sorbitol"] },

  // Vegetables
  "avocado": { lim: 30, u: "g", g: ["sorbitol"] },
  "sweet potato": { lim: 75, u: "g", g: ["mannitol"] },
  "broccoli": { lim: 75, u: "g", g: ["fructose"], note: "Use the florets. The stalks are higher in fructose." },
  "zucchini": { lim: 65, u: "g", g: ["fructans"] },
  "eggplant": { lim: 75, u: "g", g: ["sorbitol"] },
  "red capsicum": { lim: 43, u: "g", g: ["fructose"] },
  "green capsicum": { lim: 75, u: "g", g: ["sorbitol"] },
  "cherry tomatoes": { lim: 75, u: "g", g: ["fructose"] },
  "tomato": { lim: 65, u: "g", g: ["fructose"] },
  "canned tomatoes": { lim: 92, u: "g", g: ["fructose"] },
  "green beans": { lim: 75, u: "g", g: ["sorbitol"] },
  "corn kernels": { lim: 38, u: "g", g: ["sorbitol"] },
  "white cabbage": { lim: 75, u: "g", g: ["sorbitol"] },
  "red cabbage": { lim: 75, u: "g", g: ["fructans"] },
  "onion": { lim: 0, g: ["fructans"] },
  "garlic": { lim: 0, g: ["fructans"] },
  "leek (white part)": { lim: 0, g: ["fructans"] },
  "button mushrooms": { lim: 0, g: ["mannitol"] },
  "cauliflower": { lim: 0, g: ["mannitol"] },
  "kimchi": { lim: 0, g: ["fructans"], note: "Usually made with garlic and onion. For a vegan dish, check it is fish-free." },
  "spring onion greens": { note: "Green tops only. The white bulb is high in fructans." },
  "leek greens": { note: "Dark green leaves only. The white part is high in fructans." },
  "oyster mushrooms": { note: "Oyster mushrooms are low FODMAP, unlike button mushrooms." },

  // Grains & breads
  "rolled oats": { lim: 52, u: "g", g: ["fructans"] },
  "sourdough spelt bread": { lim: 2, u: "slice", g: ["fructans"], note: "Must be 100% spelt, slow-fermented sourdough." },
  "corn tortillas": { lim: 2, u: "", g: ["fructans"] },
  "wheat pasta": { lim: 0, g: ["fructans"] },
  "filo pastry": { lim: 0, g: ["fructans"] },
  "pita bread (wheat)": { lim: 0, g: ["fructans"] },
  "soba noodles (100% buckwheat)": { note: "Many soba noodles contain wheat. Check the label says 100% buckwheat." },
  "gluten-free wraps": { note: "Check the label for inulin, chicory root, onion or garlic." },
  "gluten-free pizza base": { note: "Check the label for inulin, chicory root, onion or garlic." },
  "gluten-free breadcrumbs": { note: "Check the label for onion or garlic." },
  "corn chips": { note: "Plain salted only, with no onion or garlic seasoning." },

  // Dairy & alternatives
  "feta": { lim: 40, u: "g", g: ["lactose"], note: "Check it is made with vegetarian rennet." },
  "halloumi": { lim: 40, u: "g", g: ["lactose"], note: "Check it is made with vegetarian rennet." },
  "mozzarella": { lim: 40, u: "g", g: ["lactose"], note: "Check it is made with vegetarian rennet." },
  "cheddar": { lim: 40, u: "g", g: ["lactose"], note: "Choose a vegetarian (non-animal rennet) cheddar." },
  "vegetarian parmesan": { lim: 40, u: "g", g: ["lactose"], note: "Real Parmigiano-Reggiano uses animal rennet, so use a vegetarian hard cheese." },
  "ricotta": { lim: 40, u: "g", g: ["lactose"] },
  "sour cream": { lim: 40, u: "g", g: ["lactose"] },
  "milk (regular cow's)": { lim: 0, g: ["lactose"] },
  "natural yoghurt (regular)": { lim: 0, g: ["lactose"] },
  "coconut milk": { lim: 125, u: "ml", g: ["sorbitol"], note: "Canned coconut milk." },
  "coconut yoghurt": { note: "Check the label for inulin." },

  // Fruit & sweet
  "blueberries": { lim: 40, u: "g", g: ["fructose"] },
  "strawberries": { lim: 65, u: "g", g: ["fructose"] },
  "raspberries": { lim: 60, u: "g", g: ["fructose"] },
  "banana": { lim: 1, u: "", g: ["fructans"], note: "Firm, just-yellow bananas only. Ripe, spotty bananas are high in fructans." },
  "kiwi fruit": { lim: 2, u: "", g: ["fructose"] },
  "pineapple": { lim: 140, u: "g", g: ["fructose"] },
  "mango": { lim: 0, g: ["fructose"] },
  "apple": { lim: 0, g: ["fructose", "sorbitol"] },
  "blackberries": { lim: 0, g: ["sorbitol"] },
  "honey": { lim: 0, g: ["fructose"] },
  "balsamic vinegar": { lim: 1, u: "tbsp", g: ["fructose"] },
  "dark chocolate": { lim: 30, u: "g", g: ["fructans"], note: "For a vegan dish, check it is dairy-free." },

  // Pantry
  "garlic-infused oil": { note: "FODMAPs don't dissolve into oil, so this gives you garlic flavour without the fructans." },
  "miso paste": { lim: 2, u: "tbsp", g: ["fructans"] },
  "vegetable stock": { note: "Use an onion- and garlic-free stock (low-FODMAP stock powder or homemade)." },
  "curry powder": { note: "Check the blend has no onion or garlic." },
  "garam masala": { note: "Check the blend has no onion or garlic." },
  "chilli powder": { note: "Check the blend has no onion or garlic." },
  "asafoetida": { note: "A pinch gives an onion-like flavour. Pick a gluten-free one, since many are cut with wheat flour." },
  "vegan mayonnaise": { note: "Check it is garlic-free." },
};

// Pantry items left out of the ingredient picker.
window.STAPLES = ["salt", "black pepper", "water"];
