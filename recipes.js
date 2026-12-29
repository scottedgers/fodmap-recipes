// Every recipe serves 2 at base quantities. The page scales them to 1-4 serves.
// n = name, c = cuisine, m = meal, t = minutes, v = 1 if vegan (otherwise vegetarian)
// i = ingredients: [quantity, unit, ingredient name, preparation note]
// s = steps, tip = optional note
// A recipe's FODMAP phase is not stored here: the page works it out from fodmap.js.
window.RECIPES = [
// ───────────── BREAKFAST ─────────────
{n:"Mexican Tofu Scramble Tacos",c:"Mexican",m:"Breakfast",t:25,v:1,i:[
 [300,"g","firm tofu","pressed and crumbled"],[1,"tbsp","garlic-infused oil"],[1,"tsp","ground cumin"],[1,"tsp","smoked paprika"],[0.5,"tsp","ground turmeric"],
 [80,"g","red capsicum","finely diced"],[2,"stalk","spring onion greens","sliced"],[4,"","corn tortillas","warmed"],[140,"g","cherry tomatoes","chopped"],
 [1,"","lime"],[1,"handful","coriander"],[60,"g","avocado","sliced"],[null,"","salt","to taste"],[null,"","black pepper","to taste"]],
 s:["Heat the oil in a frying pan over medium heat and cook the capsicum for 3 minutes.","Add the tofu, cumin, paprika and turmeric. Cook for 5–6 minutes, stirring, until lightly golden. Season well.","For a quick salsa, toss the tomatoes with half the coriander, the juice of half the lime and a pinch of salt.","Fill the warm tortillas with scramble, salsa, avocado and spring onion greens. Serve with the rest of the lime in wedges."]},

{n:"Tofu Menemen",c:"Turkish",m:"Breakfast",t:25,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[140,"g","green capsicum","thinly sliced"],[130,"g","tomato","diced"],[1,"tbsp","tomato paste"],[300,"g","firm tofu","crumbled"],
 [0.5,"tsp","ground turmeric"],[1,"tsp","chilli flakes","Turkish pul biber if you have it"],[0.5,"tsp","dried oregano"],[1,"handful","parsley","chopped"],
 [2,"slice","sourdough spelt bread","toasted"],[null,"","salt","to taste"]],
 s:["Warm the oil in a pan and soften the capsicum for 5 minutes.","Add the tomato and tomato paste and cook down for 4–5 minutes until saucy.","Stir in the tofu, turmeric, chilli flakes and oregano. Cook for 4 minutes until hot through, then season.","Scatter with parsley and serve straight from the pan with the toast."]},

{n:"Bircher Muesli with Blueberries",c:"Swiss",m:"Breakfast",t:10,v:1,i:[
 [100,"g","rolled oats"],[250,"ml","almond milk"],[100,"g","coconut yoghurt"],[1,"tbsp","chia seeds"],[1,"tbsp","maple syrup"],[0.5,"tsp","ground cinnamon"],
 [80,"g","blueberries"],[20,"g","pumpkin seeds"]],
 s:["Mix the oats, almond milk, yoghurt, chia, maple syrup and cinnamon in a bowl or jar.","Cover and chill overnight, or for at least 2 hours.","Loosen with a splash more milk if needed and top with blueberries and pumpkin seeds."],
 tip:"Keeps 2 days in the fridge, so make a double batch."},

{n:"Peanut Butter & Banana Porridge",c:"American",m:"Breakfast",t:10,v:0,i:[
 [100,"g","rolled oats"],[400,"ml","lactose-free milk"],[1,"","banana","firm, sliced"],[2,"tbsp","peanut butter"],[1,"tsp","ground cinnamon"],[1,"tbsp","maple syrup"],[null,"","salt","a pinch"]],
 s:["Simmer the oats, milk and salt in a saucepan for 5 minutes, stirring often.","Stir in the cinnamon and half the banana.","Spoon into bowls and top with the rest of the banana, a swirl of peanut butter and the maple syrup."],
 tip:"For a vegan version, use almond milk."},

{n:"Buckwheat Crêpes with Strawberries & Maple",c:"French",m:"Breakfast",t:35,v:0,i:[
 [100,"g","buckwheat flour"],[250,"ml","lactose-free milk"],[1,"tbsp","ground flaxseed"],[null,"","salt","a pinch"],[15,"g","butter","for the pan"],
 [130,"g","strawberries","sliced"],[2,"tbsp","maple syrup"],[100,"g","lactose-free yoghurt"]],
 s:["Whisk the flour, milk, flaxseed and salt into a smooth batter. Rest it for 15 minutes so it thickens.","Heat a non-stick pan over medium-high heat and brush it with butter.","Pour in a thin layer of batter and swirl. Cook for 1–2 minutes until it releases, then flip for 30 seconds.","Fill with strawberries and yoghurt, fold and drizzle with maple syrup."],
 tip:"These are egg-free, so they are a little more fragile than classic crêpes. Keep them thin and the pan hot."},

{n:"Vegan Full English",c:"British",m:"Breakfast",t:35,v:1,i:[
 [300,"g","potato","diced small"],[2,"tbsp","vegetable oil"],[200,"g","firm tofu","sliced into 1 cm slabs"],[1,"tsp","smoked paprika"],[1,"tbsp","soy sauce"],
 [130,"g","tomato","halved"],[100,"g","oyster mushrooms"],[100,"g","spinach"],[1,"tbsp","garlic-infused oil"],[2,"slice","sourdough spelt bread","toasted"],
 [null,"","salt","to taste"],[null,"","black pepper","to taste"]],
 s:["Parboil the potato for 5 minutes, then drain and fry in 1 tbsp vegetable oil for 10–12 minutes until crisp.","Brush the tofu with soy sauce and paprika and fry in the remaining oil for 3 minutes each side.","In another pan, cook the tomatoes cut side down in the garlic-infused oil with the mushrooms for 5 minutes. Wilt the spinach in at the end.","Season everything and serve with the toast."]},

{n:"Coconut Chia Pudding with Kiwi & Lime",c:"Australian",m:"Breakfast",t:10,v:1,i:[
 [40,"g","chia seeds"],[150,"ml","coconut milk"],[150,"ml","almond milk"],[1,"tbsp","maple syrup"],[0.5,"tsp","vanilla extract"],
 [2,"","kiwi fruit","peeled and diced"],[1,"","lime","zested"],[15,"g","desiccated coconut","toasted"]],
 s:["Whisk the chia, coconut milk, almond milk, maple syrup and vanilla together. Stir again after 5 minutes to stop clumps.","Chill for at least 3 hours or overnight.","Top with kiwi, lime zest and toasted coconut."]},

{n:"Smashed Avocado & Edamame on Sourdough",c:"Australian",m:"Breakfast",t:10,v:1,i:[
 [2,"slice","sourdough spelt bread"],[60,"g","avocado"],[100,"g","edamame","shelled, cooked"],[1,"","lemon"],[120,"g","tomato","sliced"],
 [0.25,"tsp","chilli flakes"],[20,"g","pumpkin seeds","toasted"],[null,"","salt","to taste"]],
 s:["Toast the bread.","Roughly mash the avocado and edamame with half the lemon juice, salt and pepper.","Pile onto the toast and top with tomato, chilli flakes, pumpkin seeds and another squeeze of lemon."]},

// ───────────── LUNCH ─────────────
{n:"Tofu Shawarma Wraps with Tahini Sauce",c:"Middle Eastern",m:"Lunch",t:35,v:1,i:[
 [300,"g","firm tofu","pressed and thinly sliced"],[1,"tbsp","garlic-infused oil"],[1,"tsp","ground cumin"],[1,"tsp","ground coriander"],[1,"tsp","smoked paprika"],
 [0.25,"tsp","ground cinnamon"],[1,"","lemon"],[2,"tbsp","tahini"],[30,"ml","water"],[4,"","gluten-free wraps"],[120,"g","tomato","sliced"],
 [100,"g","cucumber","sliced"],[60,"g","lettuce","shredded"],[1,"handful","parsley"],[null,"","salt","to taste"]],
 s:["Toss the tofu with the oil, spices, the juice of half the lemon and a big pinch of salt. Leave for 10 minutes if you have time.","Fry in a hot pan for 6–8 minutes until the edges char.","Whisk the tahini, the rest of the lemon juice, the water and a pinch of salt into a pourable sauce.","Warm the wraps and fill with lettuce, tomato, cucumber, tofu, parsley and plenty of tahini sauce."]},

{n:"Tofu Rice Paper Rolls with Peanut Sauce",c:"Vietnamese",m:"Lunch",t:30,v:1,i:[
 [8,"sheet","rice paper"],[60,"g","rice vermicelli"],[200,"g","firm tofu","cut into strips and pan-fried"],[1,"","carrot","julienned"],[100,"g","cucumber","julienned"],
 [60,"g","lettuce"],[1,"handful","mint"],[1,"handful","coriander"],[3,"tbsp","peanut butter"],[1,"tbsp","soy sauce"],[1,"","lime"],[1,"tsp","maple syrup"],
 [1,"","red chilli","finely chopped"],[45,"ml","water","warm"]],
 s:["Soak the vermicelli in boiling water for 3 minutes, then drain and rinse cold.","Dip one rice paper sheet in warm water for about 5 seconds and lay it flat. Add lettuce, noodles, carrot, cucumber, tofu and herbs.","Fold in the sides and roll up tightly. Repeat with the rest.","Whisk the peanut butter, soy sauce, lime juice, maple syrup, chilli and warm water into a dipping sauce."]},

{n:"Thai Peanut Rice Noodle Salad",c:"Thai",m:"Lunch",t:25,v:1,i:[
 [150,"g","rice noodles"],[1,"","carrot","julienned"],[100,"g","cucumber","julienned"],[80,"g","red capsicum","thinly sliced"],[100,"g","edamame","shelled, cooked"],
 [60,"g","red cabbage","finely shredded"],[1,"handful","mint"],[1,"handful","coriander"],[40,"g","peanuts","roasted, chopped"],[3,"tbsp","peanut butter"],
 [2,"tbsp","soy sauce"],[1,"","lime"],[1,"tbsp","maple syrup"],[1,"","red chilli","finely chopped"],[1,"tsp","ginger","grated"],[45,"ml","water","warm"]],
 s:["Cook the noodles according to the packet, then rinse under cold water and drain well.","Whisk the peanut butter, soy sauce, lime juice, maple syrup, chilli, ginger and warm water into a dressing.","Toss the noodles with the vegetables, edamame, herbs and dressing.","Top with the chopped peanuts. Keeps well for a packed lunch."]},

{n:"Peruvian Quinoa & Roast Pumpkin Salad with Ají Verde",c:"Peruvian",m:"Lunch",t:40,v:1,i:[
 [150,"g","quinoa","rinsed"],[400,"g","kent pumpkin","cubed"],[1,"tbsp","olive oil"],[1,"tsp","ground cumin"],[1,"handful","coriander"],[1,"","green chilli"],
 [1,"","lime"],[2,"tbsp","garlic-infused oil"],[30,"ml","water"],[60,"g","spinach"],[70,"g","corn kernels"],[30,"g","pumpkin seeds"],[null,"","salt","to taste"]],
 s:["Heat the oven to 200°C. Toss the pumpkin with olive oil, cumin and salt and roast for 25 minutes.","Simmer the quinoa in 300 ml water for 12–15 minutes until tender, then drain and cool slightly.","For the ají verde, blend the coriander, chilli, lime juice, garlic-infused oil, water and a pinch of salt.","Toss the quinoa with the spinach, corn and pumpkin. Drizzle with ají verde and scatter over the seeds."]},

{n:"Greek Quinoa Salad with Feta & Chickpeas",c:"Greek",m:"Lunch",t:25,v:0,i:[
 [150,"g","quinoa","rinsed"],[100,"g","cucumber","diced"],[140,"g","cherry tomatoes","halved"],[80,"g","red capsicum","diced"],[40,"g","olives","kalamata, halved"],
 [80,"g","feta","crumbled"],[80,"g","canned chickpeas","drained and rinsed"],[1,"handful","mint"],[1,"handful","parsley"],[1,"","lemon"],
 [2,"tbsp","olive oil"],[1,"tsp","dried oregano"],[null,"","salt","to taste"]],
 s:["Cook the quinoa in 300 ml simmering water for 12–15 minutes. Drain and spread out to cool.","Whisk the lemon juice, olive oil, oregano and salt.","Toss everything except the feta with the dressing, then crumble the feta over the top."]},

{n:"Spinach, Capsicum & Cheddar Quesadillas",c:"Mexican",m:"Lunch",t:20,v:0,i:[
 [4,"","corn tortillas"],[80,"g","cheddar","grated"],[60,"g","spinach","chopped"],[80,"g","red capsicum","finely sliced"],[70,"g","corn kernels"],
 [1,"tsp","ground cumin"],[1,"tbsp","garlic-infused oil"],[2,"stalk","spring onion greens","sliced"],[2,"tbsp","lactose-free yoghurt"],[1,"","lime"]],
 s:["Soften the capsicum in the oil for 4 minutes. Add the corn, cumin and spinach and stir until the spinach wilts.","Scatter half the cheese over 2 tortillas, add the filling and spring onion, then the rest of the cheese, and top with the other tortillas.","Cook in a dry pan for 2–3 minutes each side until crisp and melted.","Cut into wedges and serve with yoghurt and lime."]},

{n:"Onigiri with Miso Tofu & Quick Cucumber Pickle",c:"Japanese",m:"Lunch",t:40,v:1,i:[
 [200,"g","sushi rice"],[150,"g","firm tofu","crumbled"],[1,"tbsp","miso paste"],[1,"tsp","maple syrup"],[1,"tsp","sesame oil"],[2,"sheet","nori","cut into strips"],
 [1,"tsp","sesame seeds"],[150,"g","cucumber","thinly sliced"],[2,"tbsp","rice vinegar"],[1,"tsp","brown sugar"],[null,"","salt","to taste"]],
 s:["Rinse the rice until the water runs clear. Cook it with 260 ml water, covered, for 12 minutes, then rest for 10.","Fry the tofu in the sesame oil for 4 minutes, then stir in the miso and maple syrup.","For the pickle, toss the cucumber with the vinegar, sugar and a pinch of salt.","With wet, salted hands, shape the rice into triangles with a spoonful of tofu in the middle. Wrap with nori and sprinkle with sesame."]},

{n:"Quinoa Tabbouleh with Chickpeas",c:"Lebanese",m:"Lunch",t:25,v:1,i:[
 [100,"g","quinoa","rinsed"],[2,"handful","parsley","finely chopped"],[1,"handful","mint","finely chopped"],[130,"g","tomato","finely diced"],[100,"g","cucumber","finely diced"],
 [2,"stalk","spring onion greens","sliced"],[80,"g","canned chickpeas","drained and rinsed"],[1,"","lemon"],[3,"tbsp","olive oil"],[0.25,"tsp","ground cinnamon"],[null,"","salt","to taste"]],
 s:["Simmer the quinoa in 200 ml water for 12–15 minutes, then drain and cool completely.","Mix it with the herbs, tomato, cucumber, spring onion and chickpeas.","Dress with lemon juice, olive oil, cinnamon and plenty of salt. It should be bright and herb-heavy."]},

{n:"Roast Pumpkin, Lentil & Walnut Salad",c:"Australian",m:"Lunch",t:40,v:1,i:[
 [500,"g","kent pumpkin","cut into wedges"],[1,"tbsp","olive oil"],[1,"tbsp","maple syrup"],[0.5,"tsp","chilli flakes"],[80,"g","spinach"],[50,"g","walnuts","toasted"],
 [80,"g","canned lentils","drained and rinsed"],[2,"tbsp","olive oil","for the dressing"],[1,"tbsp","red wine vinegar"],[1,"tsp","dijon mustard"],[null,"","salt","to taste"]],
 s:["Heat the oven to 200°C. Toss the pumpkin with oil, maple syrup, chilli and salt and roast for 25–30 minutes.","Whisk the dressing oil, vinegar, mustard and a pinch of salt.","Toss the spinach and lentils with half the dressing, then top with the warm pumpkin, walnuts and the rest of the dressing."]},

{n:"Carrot, Potato & Thyme Potage",c:"French",m:"Lunch",t:40,v:1,i:[
 [1,"tbsp","garlic-infused oil"],[2,"stalk","leek greens","sliced"],[4,"","carrot","sliced"],[200,"g","potato","diced"],[1,"tsp","dried thyme"],
 [700,"ml","vegetable stock"],[100,"ml","almond milk"],[1,"tbsp","chives","snipped"],[2,"slice","sourdough spelt bread"],[null,"","salt","to taste"]],
 s:["Soften the leek greens in the oil for 3 minutes.","Add the carrot, potato, thyme and stock. Simmer for 20 minutes until very soft.","Blend until smooth, stir in the almond milk and season.","Serve topped with chives, with the bread on the side."]},

{n:"Minestrone with Chickpeas",c:"Italian",m:"Lunch",t:45,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[1,"","carrot","diced"],[120,"g","zucchini","diced"],[150,"g","potato","diced"],[100,"g","green beans","cut short"],
 [180,"g","canned tomatoes"],[800,"ml","vegetable stock"],[80,"g","canned chickpeas","drained and rinsed"],[60,"g","gluten-free pasta","small shapes"],
 [60,"g","kale","shredded"],[1,"handful","basil"],[1,"tbsp","nutritional yeast"],[null,"","salt","to taste"]],
 s:["Cook the carrot in the oil for 5 minutes.","Add the potato, tomatoes and stock and simmer for 10 minutes.","Add the zucchini, beans, chickpeas and pasta and simmer until the pasta is cooked (see the packet).","Stir in the kale for the last 2 minutes. Season, then finish with basil and nutritional yeast."]},

{n:"Halloumi, Zucchini & Capsicum Sourdough Sandwich",c:"Cypriot",m:"Lunch",t:20,v:0,i:[
 [4,"slice","sourdough spelt bread"],[80,"g","halloumi","sliced"],[120,"g","zucchini","sliced lengthways"],[80,"g","red capsicum","in strips"],[30,"g","spinach"],
 [1,"tbsp","garlic-infused oil"],[2,"tbsp","lactose-free yoghurt"],[1,"handful","mint","chopped"],[0.5,"","lemon"]],
 s:["Brush the zucchini and capsicum with oil and griddle for 3–4 minutes each side.","Griddle the halloumi for 1–2 minutes each side until golden.","Mix the yoghurt with mint, a squeeze of lemon and salt.","Spread the bread with mint yoghurt and layer with spinach, vegetables and halloumi."]},

{n:"German Potato Pancakes with Chive Yoghurt",c:"German",m:"Lunch",t:40,v:0,i:[
 [600,"g","potato","peeled and coarsely grated"],[3,"tbsp","gluten-free flour"],[1,"tbsp","cornflour"],[0.5,"tsp","baking powder"],[2,"stalk","spring onion greens","finely sliced"],
 [4,"tbsp","vegetable oil"],[150,"g","lactose-free yoghurt"],[1,"tbsp","chives","snipped"],[0.5,"","lemon"],[60,"g","lettuce"],[null,"","salt","to taste"]],
 s:["Squeeze as much liquid as you can from the grated potato using a clean tea towel. This is the key to crisp pancakes.","Mix in the flour, cornflour, baking powder, spring onion and 1 tsp salt.","Fry heaped spoonfuls, flattened, in hot oil for 3–4 minutes each side until deep golden. Drain on paper.","Stir the chives and a squeeze of lemon into the yoghurt and serve with the pancakes and a little dressed lettuce."],
 tip:"Apple sauce is the classic side, but apple is high in fructose and sorbitol."},

{n:"Miso Soup with Tofu & Rice",c:"Japanese",m:"Lunch",t:20,v:1,i:[
 [600,"ml","water"],[1,"piece","kombu","about 5 cm"],[2,"tbsp","miso paste"],[150,"g","firm tofu","cubed"],[1,"tbsp","dried wakame"],[100,"g","bok choy","sliced"],
 [2,"stalk","spring onion greens","sliced"],[150,"g","sushi rice"]],
 s:["Cook the rice.","Heat the water and kombu gently for 10 minutes without boiling, then take out the kombu.","Add the tofu, wakame and bok choy and simmer for 2 minutes.","Turn off the heat and whisk in the miso. Don't boil it after this. Serve with spring onion greens and rice on the side."]},

// ───────────── DINNER ─────────────
{n:"Tofu Cacciatore with Soft Polenta",c:"Italian",m:"Dinner",t:40,v:1,i:[
 [300,"g","firm tofu","cubed"],[2,"tbsp","garlic-infused oil"],[140,"g","green capsicum","sliced"],[180,"g","canned tomatoes"],[1,"tbsp","tomato paste"],
 [40,"g","olives","black, halved"],[1,"tsp","dried oregano"],[1,"sprig","rosemary"],[250,"ml","vegetable stock"],[100,"g","polenta"],[450,"ml","water"],
 [1,"tbsp","nutritional yeast"],[1,"handful","parsley"],[null,"","salt","to taste"]],
 s:["Brown the tofu in half the oil for 6–8 minutes, then set it aside.","In the remaining oil, cook the capsicum for 5 minutes. Add the tomato paste, tomatoes, stock, oregano and rosemary.","Return the tofu with the olives and simmer for 15 minutes until thick.","Meanwhile, whisk the polenta into the boiling salted water and cook, stirring, until thick (see the packet). Stir in the nutritional yeast.","Serve the cacciatore over the polenta with parsley."]},

{n:"Miso-Glazed Eggplant & Tofu Rice Bowls",c:"Japanese",m:"Dinner",t:35,v:1,i:[
 [150,"g","eggplant","cut into wedges"],[200,"g","firm tofu","cubed"],[2,"tbsp","miso paste"],[1,"tbsp","maple syrup"],[1,"tbsp","rice vinegar"],[1,"tsp","sesame oil"],
 [1,"tsp","ginger","grated"],[150,"g","sushi rice"],[100,"g","edamame","shelled"],[1,"tsp","sesame seeds"],[1,"stalk","spring onion greens","sliced"]],
 s:["Cook the rice. Heat the oven grill to high.","Mix the miso, maple syrup, rice vinegar, sesame oil and ginger.","Brush the eggplant and tofu with the glaze and grill on a lined tray for 10–12 minutes, turning once, until caramelised.","Boil the edamame for 3 minutes.","Serve everything over rice with sesame seeds and spring onion."]},

{n:"Thai Green Curry with Tofu & Green Beans",c:"Thai",m:"Dinner",t:40,v:1,i:[
 [2,"stalk","lemongrass","tender part, chopped"],[1,"tbsp","ginger","chopped"],[2,"","green chilli"],[1,"handful","coriander","with stems"],[1,"tsp","ground cumin"],
 [1,"tsp","ground coriander"],[1,"","lime"],[2,"tbsp","garlic-infused oil"],[250,"g","firm tofu","cubed"],[200,"ml","coconut milk"],[150,"ml","vegetable stock"],
 [120,"g","green beans"],[150,"g","bok choy"],[80,"g","red capsicum","sliced"],[1,"tbsp","soy sauce"],[1,"tsp","brown sugar"],[1,"handful","Thai basil"],[150,"g","jasmine rice"]],
 s:["Blend the lemongrass, ginger, chillies, coriander, spices, lime zest and half the oil into a paste.","Fry the paste in the remaining oil for 2 minutes until fragrant.","Add the coconut milk, stock, soy sauce and sugar and bring to a simmer.","Add the tofu, beans and capsicum and simmer for 6 minutes. Add the bok choy for the last 2.","Finish with lime juice and Thai basil. Serve with jasmine rice."],
 tip:"Shop-bought green curry pastes almost always contain garlic and shallot, which is why this one is homemade."},

{n:"Saag Tofu",c:"Indian",m:"Dinner",t:35,v:1,i:[
 [300,"g","firm tofu","cubed"],[2,"tbsp","garlic-infused oil"],[1,"tsp","cumin seeds"],[1,"tbsp","ginger","grated"],[1,"","green chilli","chopped"],[1,"pinch","asafoetida"],
 [1,"tsp","garam masala"],[0.5,"tsp","ground turmeric"],[250,"g","spinach"],[100,"ml","coconut milk"],[0.5,"","lemon"],[150,"g","basmati rice"],[null,"","salt","to taste"]],
 s:["Cook the rice. Brown the tofu in 1 tbsp oil and set it aside.","Heat the rest of the oil and add the cumin seeds. When they sizzle, add the ginger, chilli and asafoetida for 30 seconds.","Add the spinach in handfuls until wilted, then the turmeric and garam masala. Blend roughly with a stick blender.","Stir in the coconut milk and tofu and simmer for 5 minutes. Season and add lemon juice."]},

{n:"Greek Halloumi & Chickpea Traybake",c:"Greek",m:"Dinner",t:45,v:0,i:[
 [400,"g","potato","cut into chunks"],[80,"g","halloumi","cubed"],[80,"g","canned chickpeas","drained and rinsed"],[120,"g","zucchini","chunks"],[80,"g","red capsicum","chunks"],
 [140,"g","cherry tomatoes"],[40,"g","olives","kalamata"],[2,"tbsp","garlic-infused oil"],[2,"tsp","dried oregano"],[1,"","lemon"],[1,"handful","parsley"],[null,"","salt","to taste"]],
 s:["Heat the oven to 210°C. Toss the potato with half the oil, oregano and salt and roast for 20 minutes.","Add the zucchini, capsicum, tomatoes, chickpeas and the rest of the oil. Roast for 15 minutes more.","Nestle in the halloumi and olives and roast for 8–10 minutes until golden.","Squeeze over the lemon and scatter with parsley."]},

{n:"Spanish Smoky Potato & Chickpea Stew",c:"Spanish",m:"Dinner",t:40,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[400,"g","potato","diced"],[2,"tsp","smoked paprika"],[1,"tsp","ground cumin"],[180,"g","canned tomatoes"],
 [80,"g","canned chickpeas","drained and rinsed"],[500,"ml","vegetable stock"],[100,"g","spinach"],[1,"tbsp","red wine vinegar"],[1,"handful","parsley"],[null,"","salt","to taste"]],
 s:["Cook the potato in the oil for 5 minutes. Stir in the paprika and cumin for 30 seconds.","Add the tomatoes, stock and chickpeas and simmer for 20 minutes until the potatoes are soft and the stew thickens.","Stir in the spinach and vinegar and season well. Finish with parsley."]},

{n:"Moroccan Pumpkin & Chickpea Tagine",c:"Moroccan",m:"Dinner",t:50,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[1,"tbsp","ginger","grated"],[1,"tsp","ground cumin"],[1,"tsp","ground cinnamon"],[0.5,"tsp","ground turmeric"],[1,"tsp","paprika"],
 [400,"g","kent pumpkin","cubed"],[2,"","carrot","chunks"],[80,"g","canned chickpeas","drained and rinsed"],[180,"g","canned tomatoes"],[400,"ml","vegetable stock"],
 [40,"g","olives","green"],[0.5,"","lemon"],[150,"g","quinoa"],[1,"handful","coriander"],[20,"g","pumpkin seeds"]],
 s:["Warm the oil and fry the ginger and spices for 1 minute.","Add the pumpkin, carrot, tomatoes and stock. Cover and simmer for 20 minutes.","Add the chickpeas and olives and simmer uncovered for 10 minutes until thick. Add lemon juice and season.","Meanwhile, simmer the quinoa in 300 ml water for 12–15 minutes. Serve the tagine over it with coriander and pumpkin seeds."]},

{n:"Tofu Bibimbap",c:"Korean",m:"Dinner",t:40,v:1,i:[
 [150,"g","sushi rice"],[200,"g","firm tofu","sliced"],[150,"g","spinach"],[1,"","carrot","julienned"],[100,"g","bean sprouts"],[120,"g","zucchini","julienned"],
 [2,"tbsp","soy sauce"],[2,"tsp","sesame oil"],[1,"tsp","sesame seeds"],[1,"tbsp","gochugaru"],[1,"tbsp","maple syrup"],[1,"tbsp","rice vinegar"],[1,"tbsp","miso paste"],
 [1,"tbsp","garlic-infused oil"]],
 s:["Cook the rice.","Mix the gochugaru, maple syrup, rice vinegar, miso and garlic-infused oil into a sauce. This replaces gochujang, which usually contains garlic and wheat.","Pan-fry the tofu with 1 tbsp soy sauce until golden.","Separately, briefly cook the spinach, carrot, bean sprouts and zucchini, seasoning each with a little sesame oil and soy sauce.","Arrange everything over the rice, top with sesame seeds, and mix in the sauce at the table."]},

{n:"Mapo-style Tofu with Oyster Mushrooms",c:"Chinese",m:"Dinner",t:30,v:1,i:[
 [1,"tbsp","garlic-infused oil"],[1,"tsp","Sichuan peppercorns","toasted and ground"],[1,"tbsp","ginger","minced"],[100,"g","oyster mushrooms","finely chopped"],
 [1,"tbsp","miso paste"],[1,"tsp","chilli flakes"],[300,"g","firm tofu","2 cm cubes"],[200,"ml","vegetable stock"],[1,"tbsp","soy sauce"],[1,"tsp","brown sugar"],
 [2,"tsp","cornflour","mixed with 2 tbsp water"],[2,"stalk","spring onion greens","sliced"],[150,"g","jasmine rice"]],
 s:["Cook the rice.","Fry the mushrooms in the oil over high heat for 5 minutes until browned and crisp.","Add the ginger, chilli and miso for 1 minute, then the stock, soy sauce and sugar.","Slide in the tofu and simmer gently for 5 minutes. Stir in the cornflour slurry to thicken.","Finish with Sichuan pepper and spring onion greens."],
 tip:"Traditionally made with silken tofu, which is high in GOS, so firm tofu is used here."},

{n:"Tempeh Satay with Cucumber Salad",c:"Indonesian",m:"Dinner",t:40,v:1,i:[
 [200,"g","tempeh","cubed"],[2,"tbsp","soy sauce"],[1,"tbsp","brown sugar"],[3,"tbsp","peanut butter"],[100,"ml","coconut milk"],[1,"","lime"],[1,"","red chilli"],
 [1,"tsp","ginger","grated"],[150,"g","cucumber","sliced"],[1,"tbsp","rice vinegar"],[150,"g","jasmine rice"],[20,"g","peanuts","chopped"]],
 s:["Cook the rice. Steam the tempeh for 10 minutes, which removes its bitterness.","Toss the tempeh with soy sauce and sugar, thread onto skewers and grill or pan-fry for 8 minutes, turning, until sticky.","Simmer the peanut butter, coconut milk, lime juice, chilli and ginger for 3 minutes, loosening with water if needed.","Toss the cucumber with rice vinegar and a pinch of salt. Serve with the satay, sauce, rice and peanuts."]},

{n:"Tempeh Bolognese",c:"Italian",m:"Dinner",t:40,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[1,"","carrot","finely diced"],[200,"g","tempeh","crumbled"],[2,"tbsp","tomato paste"],[180,"g","canned tomatoes"],[1,"tsp","dried oregano"],
 [2,"tbsp","soy sauce"],[200,"ml","vegetable stock"],[1,"handful","basil"],[180,"g","gluten-free pasta","spaghetti"],[2,"tbsp","nutritional yeast"]],
 s:["Fry the carrot in the oil for 5 minutes.","Add the tempeh and cook for 5 minutes until browned. Stir in the tomato paste for 1 minute.","Add the tomatoes, oregano, soy sauce and stock and simmer for 20 minutes until rich.","Cook the pasta, then toss with the sauce, basil and nutritional yeast."]},

{n:"BBQ Tempeh Bowls with Slaw",c:"American",m:"Dinner",t:35,v:1,i:[
 [200,"g","tempeh","sliced"],[2,"tbsp","tomato paste"],[2,"tbsp","maple syrup"],[1,"tbsp","soy sauce"],[1,"tbsp","red wine vinegar"],[1,"tsp","smoked paprika"],
 [140,"g","white cabbage","shredded"],[1,"","carrot","grated"],[2,"tbsp","vegan mayonnaise"],[1,"tsp","dijon mustard"],[1,"","lime"],[70,"g","corn kernels"],
 [150,"g","brown rice"],[2,"stalk","spring onion greens","sliced"]],
 s:["Cook the rice. Steam the tempeh for 10 minutes.","Mix the tomato paste, maple syrup, soy sauce, vinegar and paprika into a BBQ sauce. Coat the tempeh and pan-fry for 3 minutes each side.","Mix the cabbage and carrot with mayo, mustard and lime juice.","Char the corn in a dry pan. Build bowls of rice, slaw, corn and tempeh, then top with spring onion."]},

{n:"Lentil & Walnut Tacos",c:"Mexican",m:"Dinner",t:25,v:1,i:[
 [1,"tbsp","garlic-infused oil"],[90,"g","canned lentils","drained and rinsed"],[60,"g","walnuts","finely chopped"],[1,"tsp","ground cumin"],[1,"tsp","smoked paprika"],
 [1,"tsp","dried oregano"],[1,"tbsp","tomato paste"],[1,"tbsp","soy sauce"],[60,"ml","water"],[4,"","corn tortillas"],[60,"g","lettuce","shredded"],
 [140,"g","cherry tomatoes","chopped"],[1,"","lime"],[1,"handful","coriander"],[1,"","green chilli","sliced"]],
 s:["Toast the walnuts in the oil for 2 minutes. Add the spices for 30 seconds.","Add the lentils, tomato paste, soy sauce and water and cook for 4 minutes until it looks like mince.","Warm the tortillas and fill with lettuce, lentil-walnut mince, tomatoes, chilli and coriander. Squeeze over the lime."]},

{n:"Ethiopian-style Alicha with Gomen",c:"Ethiopian",m:"Dinner",t:45,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[1,"tbsp","ginger","grated"],[1,"tsp","ground turmeric"],[0.5,"tsp","ground cumin"],[300,"g","potato","chunks"],[2,"","carrot","chunks"],
 [140,"g","white cabbage","shredded"],[150,"g","kale","shredded"],[1,"","green chilli","split"],[250,"ml","vegetable stock"],[150,"g","basmati rice"],[0.5,"","lemon"]],
 s:["Cook the rice.","Warm half the oil with the ginger, turmeric and cumin. Add the potato, carrot and stock, cover and simmer for 15 minutes.","Add the cabbage and simmer for 8 minutes until everything is tender. This is the alicha.","Separately, cook the kale in the remaining oil with the chilli for 5 minutes and finish with lemon. This is the gomen.","Serve the two side by side with rice."],
 tip:"Usually eaten with injera. Pure teff injera is a good low-FODMAP option if you can find it."},

{n:"Jerk Tofu with Coconut Rice & Pineapple Salsa",c:"Caribbean",m:"Dinner",t:45,v:1,i:[
 [300,"g","firm tofu","sliced"],[3,"stalk","spring onion greens"],[1,"","red chilli","scotch bonnet if you're brave"],[1,"tsp","dried thyme"],[1,"tsp","ground allspice"],
 [1,"tbsp","ginger"],[2,"tbsp","soy sauce"],[1,"","lime"],[1,"tbsp","brown sugar"],[0.25,"tsp","ground cinnamon"],[1,"tbsp","garlic-infused oil"],
 [150,"g","jasmine rice"],[200,"ml","coconut milk"],[100,"ml","water"],[140,"g","pineapple","diced"],[1,"handful","coriander"]],
 s:["Blend the spring onion, chilli, thyme, allspice, ginger, soy sauce, half the lime juice, sugar, cinnamon and oil into a marinade. Coat the tofu and leave for at least 15 minutes.","Rinse the rice and simmer it in the coconut milk and water with a pinch of salt, covered, for 12 minutes. Rest for 5.","Grill or pan-fry the tofu for 4 minutes each side until charred.","Mix the pineapple, coriander and the rest of the lime juice into a salsa and serve everything together."]},

{n:"Brazilian-style Tofu Moqueca",c:"Brazilian",m:"Dinner",t:40,v:1,i:[
 [300,"g","firm tofu","cubed"],[1,"","lime"],[1,"tsp","paprika"],[2,"tbsp","garlic-infused oil"],[80,"g","red capsicum","sliced"],[120,"g","green capsicum","sliced"],
 [130,"g","tomato","sliced"],[200,"ml","coconut milk"],[100,"ml","vegetable stock"],[1,"","red chilli"],[1,"handful","coriander"],[150,"g","long-grain rice"],[null,"","salt","to taste"]],
 s:["Toss the tofu with lime juice, paprika and salt.","Cook the rice.","In a wide pan, layer the capsicums, tomato and chilli in the oil and cook for 5 minutes.","Add the tofu, coconut milk and stock and simmer gently for 15 minutes without stirring too much.","Finish with coriander and serve over rice."]},

{n:"Persian Herbed Rice with Walnuts & Cucumber Yoghurt",c:"Persian",m:"Dinner",t:40,v:0,i:[
 [150,"g","basmati rice"],[1,"pinch","saffron","steeped in 2 tbsp hot water"],[30,"g","butter"],[1,"handful","dill"],[1,"handful","parsley"],[1,"handful","chives"],
 [60,"g","walnuts","toasted"],[80,"g","canned chickpeas","drained and rinsed"],[200,"g","lactose-free yoghurt"],[100,"g","cucumber","grated and squeezed"],[1,"tsp","dried mint"],[null,"","salt","to taste"]],
 s:["Boil the rice in salted water for 6 minutes, then drain.","Melt the butter in a non-stick pot, add the rice mixed with the chopped herbs, and drizzle over the saffron water. Cover with a lid wrapped in a tea towel and steam on low for 20 minutes, until a golden crust forms on the bottom.","Warm the chickpeas.","Mix the yoghurt, cucumber, mint and salt. Serve the rice with its crust broken up, topped with walnuts and chickpeas, with the yoghurt alongside."]},

{n:"Ratatouille with Herbed Polenta",c:"French",m:"Dinner",t:55,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[150,"g","eggplant","diced"],[130,"g","zucchini","diced"],[80,"g","red capsicum","diced"],[180,"g","canned tomatoes"],[1,"tsp","dried thyme"],
 [1,"handful","basil"],[100,"g","polenta"],[450,"ml","water"],[1,"tbsp","nutritional yeast"],[1,"tbsp","olive oil"],[25,"g","pine nuts","toasted"],[null,"","salt","to taste"]],
 s:["Brown the eggplant in the oil for 6 minutes. Add the zucchini and capsicum for 5 minutes.","Add the tomatoes and thyme and simmer, partly covered, for 25 minutes until silky. Stir in torn basil.","Whisk the polenta into the boiling salted water and cook until thick. Beat in the olive oil and nutritional yeast.","Serve the ratatouille over the polenta with pine nuts."]},

{n:"Lentil & Walnut Cottage Pie",c:"British",m:"Dinner",t:70,v:1,i:[
 [600,"g","potato","chunks"],[2,"tbsp","olive oil"],[100,"ml","almond milk"],[2,"tbsp","garlic-infused oil"],[2,"stalk","leek greens","sliced"],[2,"","carrot","diced"],
 [1,"","parsnip","diced"],[90,"g","canned lentils","drained and rinsed"],[40,"g","walnuts","finely chopped"],[2,"tbsp","tomato paste"],[1,"tbsp","soy sauce"],
 [1,"tsp","dried thyme"],[300,"ml","vegetable stock"],[1,"tsp","cornflour"],[null,"","salt","to taste"]],
 s:["Boil the potatoes until tender, then mash with olive oil, almond milk and salt.","Soften the leek, carrot and parsnip in the garlic-infused oil for 8 minutes.","Add the walnuts, lentils, tomato paste, soy sauce, thyme and stock. Simmer for 10 minutes, then thicken with cornflour mixed with a little water.","Spoon into a baking dish, top with the mash and rough it up with a fork. Bake at 200°C for 25 minutes until golden."]},

{n:"Tofu Katsu Curry",c:"Japanese",m:"Dinner",t:50,v:1,i:[
 [300,"g","firm tofu","pressed, cut into slabs"],[3,"tbsp","cornflour"],[60,"ml","water"],[60,"g","gluten-free breadcrumbs","panko-style"],[3,"tbsp","vegetable oil"],
 [1,"tbsp","garlic-infused oil"],[1,"","carrot","diced"],[150,"g","potato","diced"],[1,"tbsp","curry powder"],[1,"tbsp","gluten-free flour"],[400,"ml","vegetable stock"],
 [1,"tbsp","soy sauce"],[1,"tbsp","maple syrup"],[150,"g","sushi rice"],[60,"g","white cabbage","finely shredded"]],
 s:["Cook the rice.","For the sauce, cook the carrot and potato in the garlic-infused oil for 5 minutes. Stir in the curry powder and flour for 1 minute, then whisk in the stock, soy sauce and maple syrup. Simmer for 15 minutes and blend if you like it smooth.","Mix the cornflour and water into a batter, which stands in for egg. Dip the tofu in the batter, then press it into the crumbs.","Shallow-fry in the vegetable oil for 3 minutes each side until golden.","Slice and serve over rice with the curry sauce and shredded cabbage."]},

{n:"Ginger Tofu & Bok Choy Stir-fry",c:"Chinese",m:"Dinner",t:25,v:1,i:[
 [300,"g","firm tofu","cubed"],[2,"tbsp","cornflour"],[2,"tbsp","vegetable oil"],[1,"tbsp","ginger","julienned"],[200,"g","bok choy","halved"],[80,"g","red capsicum","sliced"],
 [100,"g","oyster mushrooms","torn"],[2,"tbsp","soy sauce"],[1,"tbsp","rice vinegar"],[1,"tbsp","maple syrup"],[1,"tsp","sesame oil"],[60,"ml","water"],
 [2,"stalk","spring onion greens"],[150,"g","jasmine rice"]],
 s:["Cook the rice. Toss the tofu in the cornflour and fry in the oil until crisp all over, then set aside.","Stir-fry the ginger, mushrooms and capsicum over high heat for 3 minutes.","Add the bok choy, soy sauce, vinegar, maple syrup and water and toss for 2 minutes.","Return the tofu, toss through the sesame oil and spring onion, and serve with rice."]},

{n:"Tofu Tikka Masala",c:"Indian",m:"Dinner",t:50,v:1,i:[
 [300,"g","firm tofu","cubed"],[100,"g","coconut yoghurt"],[2,"tsp","garam masala"],[1,"tsp","paprika"],[0.5,"tsp","ground turmeric"],[1,"tbsp","ginger","grated"],
 [0.5,"","lemon"],[2,"tbsp","garlic-infused oil"],[1,"tsp","cumin seeds"],[1,"pinch","asafoetida"],[180,"g","canned tomatoes"],[1,"tbsp","tomato paste"],
 [100,"ml","coconut milk"],[1,"tsp","brown sugar"],[1,"handful","coriander"],[150,"g","basmati rice"],[null,"","salt","to taste"]],
 s:["Mix the yoghurt, half the garam masala, the paprika, turmeric, half the ginger, the lemon juice and salt. Coat the tofu and marinate for 20 minutes.","Cook the rice. Grill or pan-fry the tofu until charred at the edges.","Heat the oil with the cumin seeds, the rest of the ginger and the asafoetida for 1 minute. Add the tomatoes, tomato paste, sugar and the rest of the garam masala and simmer for 10 minutes, then blend.","Stir in the coconut milk and tofu and simmer for 5 minutes. Finish with coriander."]},

{n:"Sweet Potato & Lentil Enchiladas",c:"Mexican",m:"Dinner",t:55,v:0,i:[
 [150,"g","sweet potato","small dice"],[90,"g","canned lentils","drained and rinsed"],[60,"g","spinach"],[1,"tsp","ground cumin"],[1,"tsp","smoked paprika"],
 [1,"tbsp","garlic-infused oil"],[180,"g","canned tomatoes"],[1,"tbsp","tomato paste"],[1,"tsp","dried oregano"],[0.5,"tsp","chilli powder"],[100,"ml","water"],
 [4,"","corn tortillas"],[80,"g","cheddar","grated"],[1,"handful","coriander"],[1,"","lime"]],
 s:["Heat the oven to 200°C. Fry the sweet potato in the oil for 8 minutes until tender. Add the cumin, paprika, lentils and spinach and cook until wilted.","Simmer the tomatoes, tomato paste, oregano, chilli powder and water for 8 minutes, then blend into a sauce.","Warm the tortillas so they bend. Fill and roll them, and lay them in a baking dish.","Pour over the sauce, scatter with cheese and bake for 15–20 minutes. Finish with coriander and lime."]},

{n:"Pesto Pasta with Potato & Green Beans",c:"Italian",m:"Dinner",t:25,v:0,i:[
 [180,"g","gluten-free pasta"],[150,"g","potato","1 cm dice"],[120,"g","green beans","halved"],[2,"handful","basil"],[25,"g","pine nuts"],[3,"tbsp","garlic-infused oil"],
 [30,"g","vegetarian parmesan","grated"],[0.5,"","lemon"],[null,"","salt","to taste"]],
 s:["Blend the basil, pine nuts, oil, parmesan, lemon juice and salt into a pesto.","Boil the pasta, adding the potato with it and the beans for the last 5 minutes.","Drain, keeping a cup of the cooking water.","Toss everything with the pesto and a splash of the water until glossy."],
 tip:"Swap the cheese for 2 tbsp nutritional yeast for a vegan version."},

{n:"Pumpkin & Sage Risotto",c:"Italian",m:"Dinner",t:45,v:0,i:[
 [400,"g","kent pumpkin","small dice"],[1,"tbsp","olive oil"],[1,"tbsp","garlic-infused oil"],[2,"stalk","leek greens","sliced"],[160,"g","arborio rice"],
 [60,"ml","white wine","dry"],[800,"ml","vegetable stock","hot"],[1,"tbsp","fresh sage","chopped"],[20,"g","butter"],[40,"g","vegetarian parmesan","grated"],[20,"g","pumpkin seeds","toasted"]],
 s:["Roast the pumpkin with the olive oil at 200°C for 20 minutes.","Soften the leek greens in the garlic-infused oil. Add the rice and stir for 1 minute, then add the wine.","Add the stock a ladle at a time, stirring, for about 18 minutes until creamy.","Fold in half the pumpkin mashed and half in cubes, with the sage, butter and parmesan. Rest for 2 minutes and top with seeds."]},

{n:"Margherita Pizza on a Gluten-free Base",c:"Italian",m:"Dinner",t:30,v:0,i:[
 [2,"","gluten-free pizza base"],[180,"g","canned tomatoes"],[1,"tbsp","garlic-infused oil"],[1,"tsp","dried oregano"],[80,"g","mozzarella","torn"],
 [1,"handful","basil"],[1,"handful","rocket"],[null,"","salt","to taste"]],
 s:["Heat the oven as hot as it goes (240°C or more) with a tray inside.","Blend the tomatoes with the oil, oregano and salt.","Spread thinly over the bases and dot with mozzarella.","Bake for 8–12 minutes until bubbling. Top with basil and rocket."]},

{n:"Teriyaki Tofu Soba with Broccoli",c:"Japanese",m:"Dinner",t:25,v:1,i:[
 [180,"g","soba noodles (100% buckwheat)"],[300,"g","firm tofu","cubed"],[150,"g","broccoli","florets"],[3,"tbsp","soy sauce"],[2,"tbsp","maple syrup"],
 [1,"tbsp","rice vinegar"],[1,"tsp","ginger","grated"],[1,"tsp","cornflour"],[60,"ml","water"],[1,"tbsp","vegetable oil"],[1,"tsp","sesame seeds"],[2,"stalk","spring onion greens"]],
 s:["Whisk the soy sauce, maple syrup, vinegar, ginger, cornflour and water into a teriyaki sauce.","Fry the tofu in the oil until golden. Add the broccoli and a splash of water, cover and steam for 3 minutes.","Cook the soba (about 4 minutes) and rinse briefly.","Pour the sauce into the pan and bubble until glossy. Toss with the noodles and top with sesame and spring onion."]},

{n:"Korean Spicy Tofu & Mushroom Stew",c:"Korean",m:"Dinner",t:30,v:1,i:[
 [1,"tbsp","sesame oil"],[1,"tbsp","garlic-infused oil"],[1,"tbsp","gochugaru"],[1,"tsp","ginger","grated"],[100,"g","oyster mushrooms"],[120,"g","zucchini","half-moons"],
 [1,"tbsp","miso paste"],[1,"tbsp","soy sauce"],[500,"ml","vegetable stock"],[300,"g","firm tofu","in spoonfuls"],[100,"g","bok choy"],[2,"stalk","spring onion greens"],[150,"g","sushi rice"]],
 s:["Cook the rice.","Warm the oils with the gochugaru and ginger over low heat for 1 minute to make a chilli oil.","Add the mushrooms and zucchini for 3 minutes, then the stock, miso and soy sauce.","Add the tofu and bok choy and simmer for 6 minutes. Top with spring onion and serve bubbling, with rice."],
 tip:"Sundubu-jjigae traditionally uses silken tofu (high GOS). Firm tofu torn into rough pieces works well here."},

{n:"Lemongrass Tofu Vermicelli Bowls",c:"Vietnamese",m:"Dinner",t:35,v:1,i:[
 [300,"g","firm tofu","sliced"],[2,"stalk","lemongrass","minced"],[2,"tbsp","soy sauce"],[1,"tbsp","brown sugar"],[1,"tbsp","vegetable oil"],[120,"g","rice vermicelli"],
 [60,"g","lettuce"],[100,"g","cucumber","julienned"],[1,"","carrot","julienned"],[50,"g","bean sprouts"],[1,"handful","mint"],[1,"handful","coriander"],[30,"g","peanuts","crushed"],
 [1,"","lime"],[1,"tbsp","maple syrup"],[45,"ml","water"],[1,"","red chilli"]],
 s:["Marinate the tofu in the lemongrass, 1 tbsp soy sauce and the sugar for 15 minutes, then fry in the oil until caramelised.","Cook the vermicelli, then rinse cold.","Mix the lime juice, maple syrup, water, chilli and the rest of the soy sauce into a vegan nước chấm-style dressing.","Build bowls of lettuce, noodles, vegetables, herbs and tofu. Pour over the dressing and scatter with peanuts."]},

{n:"Tofu Phở",c:"Vietnamese",m:"Dinner",t:60,v:1,i:[
 [1000,"ml","vegetable stock"],[30,"g","ginger","halved"],[2,"pod","star anise"],[1,"stick","cinnamon"],[1,"tsp","coriander seeds"],[2,"tbsp","soy sauce"],
 [1,"tsp","maple syrup"],[150,"g","rice noodles","flat"],[200,"g","firm tofu","sliced"],[100,"g","bok choy"],[80,"g","bean sprouts"],[1,"handful","Thai basil"],
 [1,"","lime"],[1,"","red chilli","sliced"],[2,"stalk","spring onion greens"]],
 s:["Char the ginger in a dry pan or over a flame. Toast the star anise, cinnamon and coriander seeds for 1 minute.","Add the stock, soy sauce and maple syrup and simmer gently for 30 minutes, then strain.","Add the tofu and bok choy to the broth for 3 minutes.","Soak or cook the noodles, divide into bowls and ladle over the broth. Top with bean sprouts, basil, chilli, spring onion and lime."]},

{n:"Laksa with Tofu",c:"Malaysian",m:"Dinner",t:45,v:1,i:[
 [2,"stalk","lemongrass"],[1,"tbsp","ginger"],[1,"tsp","ground turmeric"],[2,"","red chilli"],[1,"tsp","ground coriander"],[1,"tsp","paprika"],[20,"g","macadamias"],
 [2,"tbsp","garlic-infused oil"],[200,"ml","coconut milk"],[500,"ml","vegetable stock"],[1,"tbsp","soy sauce"],[1,"tsp","brown sugar"],[1,"","lime"],
 [250,"g","firm tofu","cubed"],[120,"g","rice vermicelli"],[80,"g","bean sprouts"],[100,"g","bok choy"],[1,"handful","mint"],[1,"handful","coriander"]],
 s:["Blend the lemongrass, ginger, turmeric, chillies, ground coriander, paprika, macadamias and oil into a paste. The macadamias stand in for candlenuts.","Fry the paste for 3 minutes until it smells toasty.","Add the stock, coconut milk, soy sauce and sugar and simmer for 10 minutes. Add the tofu for 5 more.","Cook the noodles. Fill bowls with noodles, bok choy and sprouts, ladle over the hot laksa, and finish with herbs and lime."]},

{n:"Sri Lankan Potato & Green Bean Curry",c:"Sri Lankan",m:"Dinner",t:40,v:1,i:[
 [2,"tbsp","coconut oil"],[1,"tsp","mustard seeds"],[1,"sprig","curry leaves"],[1,"tsp","ground cumin"],[1,"tsp","ground turmeric"],[1,"stick","cinnamon"],[1,"","green chilli","split"],
 [1,"tbsp","ginger","grated"],[400,"g","potato","chunks"],[120,"g","green beans"],[80,"g","canned chickpeas","drained and rinsed"],[200,"ml","coconut milk"],[200,"ml","water"],
 [0.5,"","lime"],[150,"g","basmati rice"],[null,"","salt","to taste"]],
 s:["Cook the rice.","Heat the oil and add the mustard seeds. When they pop, add the curry leaves, chilli, ginger, cinnamon, cumin and turmeric for 30 seconds.","Add the potato, water and salt, cover and simmer for 12 minutes.","Add the beans, chickpeas and coconut milk and simmer for 8 minutes. Finish with lime juice."]},

{n:"Tofu 'Chorizo' Burrito Bowls",c:"Mexican",m:"Dinner",t:35,v:1,i:[
 [300,"g","firm tofu","crumbled"],[2,"tbsp","garlic-infused oil"],[2,"tsp","smoked paprika"],[1,"tsp","ground cumin"],[1,"tsp","dried oregano"],[0.5,"tsp","chilli flakes"],
 [1,"tbsp","red wine vinegar"],[1,"tbsp","tomato paste"],[150,"g","long-grain rice"],[1,"","lime"],[1,"handful","coriander"],[60,"g","lettuce"],
 [140,"g","cherry tomatoes"],[70,"g","corn kernels"]],
 s:["Cook the rice and stir through lime zest, half the lime juice and chopped coriander.","Fry the tofu in the oil for 8–10 minutes until well browned and crisp.","Add the spices, tomato paste and vinegar and fry for 2 more minutes. That's your chorizo.","Char the corn in a dry pan. Build bowls of rice, lettuce, tomatoes, corn and chorizo, then squeeze over the rest of the lime."]},

{n:"Cabbage & Tofu Okonomiyaki",c:"Japanese",m:"Dinner",t:30,v:1,i:[
 [100,"g","gluten-free flour"],[1,"tsp","baking powder"],[150,"ml","water"],[1,"tbsp","soy sauce"],[140,"g","white cabbage","finely shredded"],[3,"stalk","spring onion greens","sliced"],
 [150,"g","firm tofu","finely diced"],[2,"tbsp","vegetable oil"],[2,"tbsp","tomato paste"],[1,"tbsp","soy sauce","for the sauce"],[1,"tbsp","maple syrup"],
 [2,"tbsp","vegan mayonnaise"],[1,"sheet","nori","shredded"],[1,"tsp","sesame seeds"]],
 s:["Whisk the flour, baking powder, water and soy sauce into a thick, egg-free batter.","Fold in the cabbage, spring onion and tofu.","Fry two thick pancakes in the oil over medium heat for 5 minutes each side, pressing down.","Mix the tomato paste, soy sauce and maple syrup into a sauce. Drizzle it and the mayo over the pancakes, then top with nori and sesame."]},

{n:"Kung Pao Tofu",c:"Chinese",m:"Dinner",t:30,v:1,i:[
 [300,"g","firm tofu","cubed"],[2,"tbsp","cornflour"],[2,"tbsp","vegetable oil"],[1,"tsp","Sichuan peppercorns"],[4,"","dried chilli"],[140,"g","green capsicum","diced"],
 [1,"tbsp","ginger","minced"],[40,"g","peanuts"],[3,"stalk","spring onion greens"],[2,"tbsp","soy sauce"],[1,"tbsp","rice vinegar"],[1,"tbsp","brown sugar"],
 [1,"tsp","cornflour","for the sauce"],[60,"ml","water"],[150,"g","jasmine rice"]],
 s:["Cook the rice. Toss the tofu in the cornflour and fry until crisp, then set aside.","Mix the soy sauce, vinegar, sugar, cornflour and water.","Fry the peppercorns and chillies for 30 seconds. Add the ginger and capsicum for 2 minutes.","Add the sauce, tofu, peanuts and spring onion and toss until glossy."]},

{n:"Vegetable Paella",c:"Spanish",m:"Dinner",t:50,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[1,"pinch","saffron"],[2,"tsp","smoked paprika"],[80,"g","red capsicum","strips"],[100,"g","green beans"],[120,"g","zucchini","chunks"],
 [130,"g","tomato","grated"],[160,"g","paella rice"],[600,"ml","vegetable stock","hot, with the saffron steeped in"],[80,"g","canned chickpeas","drained and rinsed"],
 [1,"","lemon"],[1,"handful","parsley"]],
 s:["In a wide pan, fry the capsicum, beans and zucchini in the oil for 5 minutes.","Add the grated tomato and paprika and cook for 3 minutes until jammy.","Scatter in the rice and chickpeas, pour over the stock and stir once. Then don't stir again.","Simmer for 18–20 minutes until the rice is cooked. Turn up the heat for the last minute to form a crispy socarrat on the bottom.","Rest for 5 minutes and serve with lemon wedges and parsley."]},

{n:"West African Peanut Stew",c:"West African",m:"Dinner",t:45,v:1,i:[
 [2,"tbsp","garlic-infused oil"],[1,"tbsp","ginger","grated"],[1,"","red chilli"],[1,"tsp","ground cumin"],[1,"tsp","ground coriander"],[150,"g","sweet potato","cubed"],
 [250,"g","potato","cubed"],[180,"g","canned tomatoes"],[3,"tbsp","peanut butter"],[600,"ml","vegetable stock"],[100,"g","kale","shredded"],[150,"g","long-grain rice"],
 [20,"g","peanuts","chopped"],[1,"handful","coriander"],[1,"","lime"]],
 s:["Cook the rice.","Fry the ginger, chilli and spices in the oil for 1 minute.","Add the potatoes, tomatoes, stock and peanut butter. Simmer for 20 minutes until the potatoes are soft.","Stir in the kale for 5 minutes. Season, add lime juice, and serve with rice, peanuts and coriander."]},

{n:"Hungarian Potato Paprikash",c:"Hungarian",m:"Dinner",t:45,v:0,i:[
 [20,"g","butter"],[1,"tbsp","garlic-infused oil"],[2,"stalk","leek greens","sliced"],[2,"tbsp","paprika","sweet Hungarian"],[1,"tsp","caraway seeds"],
 [140,"g","green capsicum","sliced"],[130,"g","tomato","diced"],[600,"g","potato","chunks"],[500,"ml","vegetable stock"],[150,"g","lactose-free yoghurt"],
 [1,"handful","parsley"],[2,"slice","sourdough spelt bread"]],
 s:["Melt the butter with the oil and soften the leek greens and capsicum for 5 minutes.","Take the pan off the heat and stir in the paprika and caraway, which keeps the paprika from burning.","Add the tomato, potatoes and stock and simmer for 25 minutes until the potatoes break at the edges.","Off the heat, stir in most of the yoghurt. Serve with a dollop of the rest, parsley and bread."]},

// ───────────── SNACKS & DESSERTS ─────────────
{n:"Chilli-Lime Edamame",c:"Japanese",m:"Snack",t:10,v:1,i:[
 [180,"g","edamame","shelled"],[1,"tsp","sesame oil"],[0.5,"tsp","chilli flakes"],[1,"","lime","zested"],[null,"","salt","flaky"]],
 s:["Boil the edamame for 3 minutes and drain.","Toss with the sesame oil, chilli, lime zest, a squeeze of juice and flaky salt."]},

{n:"Caprese Skewers with Balsamic",c:"Italian",m:"Snack",t:10,v:0,i:[
 [140,"g","cherry tomatoes"],[80,"g","mozzarella","bocconcini"],[1,"handful","basil"],[1,"tbsp","olive oil"],[1,"tbsp","balsamic vinegar"],[null,"","black pepper","to taste"]],
 s:["Thread the tomatoes, mozzarella and basil onto cocktail sticks.","Drizzle with olive oil and balsamic and grind over pepper."]},

{n:"Peanut Butter Choc-chip Energy Balls",c:"Australian",m:"Snack",t:15,v:1,i:[
 [80,"g","rolled oats"],[3,"tbsp","peanut butter"],[2,"tbsp","maple syrup"],[1,"tbsp","chia seeds"],[20,"g","dark chocolate","finely chopped"],[15,"g","desiccated coconut"]],
 s:["Mix everything except the coconut until it holds together. Add a splash of water if it's dry.","Roll into 8 balls and roll them in coconut.","Chill for 20 minutes to firm up. They keep 5 days in the fridge."]},

{n:"Chocolate Coconut Pots with Raspberries",c:"French",m:"Dessert",t:15,v:1,i:[
 [200,"ml","coconut milk"],[100,"ml","almond milk"],[1.5,"tbsp","cornflour"],[2,"tbsp","cocoa powder"],[2,"tbsp","maple syrup"],[40,"g","dark chocolate","chopped"],
 [0.5,"tsp","vanilla extract"],[null,"","salt","a pinch"],[60,"g","raspberries"]],
 s:["Whisk the coconut milk, almond milk, cornflour, cocoa, maple syrup and salt in a saucepan.","Stir over medium heat until it thickens, about 4 minutes.","Take off the heat and stir in the chocolate and vanilla until smooth.","Pour into 2 glasses and chill for at least 2 hours. Top with raspberries."]},

{n:"Berry Oat Crumble",c:"British",m:"Dessert",t:45,v:1,i:[
 [130,"g","strawberries","halved"],[80,"g","blueberries"],[1,"tbsp","maple syrup"],[1,"tsp","cornflour"],[0.5,"","lemon"],[60,"g","rolled oats"],[40,"g","gluten-free flour"],
 [40,"g","brown sugar"],[40,"g","coconut oil","melted"],[0.5,"tsp","ground cinnamon"],[20,"g","pecans","chopped"]],
 s:["Heat the oven to 190°C. Toss the berries with the maple syrup, cornflour and lemon juice in a small dish.","Rub the oats, flour, sugar, coconut oil, cinnamon and pecans together into clumps.","Scatter over the fruit and bake for 25–30 minutes until golden and bubbling."],
 tip:"Good with a spoonful of coconut or lactose-free yoghurt."},

// ───────────── REINTRODUCTION & ALL-PHASE RECIPES ─────────────
// These contain higher-FODMAP ingredients. The page tags them by FODMAP group.
{n:"Chana Masala",c:"Indian",m:"Dinner",t:40,v:1,i:[
 [2,"tbsp","vegetable oil"],[1,"","onion","finely chopped"],[3,"clove","garlic","crushed"],[1,"tbsp","ginger","grated"],[1,"","green chilli"],[1,"tsp","cumin seeds"],
 [1,"tsp","garam masala"],[1,"tsp","ground coriander"],[0.5,"tsp","ground turmeric"],[180,"g","canned tomatoes"],[240,"g","canned chickpeas","drained"],
 [0.5,"","lemon"],[1,"handful","coriander"],[150,"g","basmati rice"]],
 s:["Cook the rice. Fry the cumin seeds in the oil, then add the onion and cook for 8 minutes until golden.","Add the garlic, ginger and chilli for 1 minute, then the ground spices.","Add the tomatoes and chickpeas with 150 ml water and simmer for 15 minutes, crushing a few chickpeas to thicken.","Finish with lemon and coriander."]},

{n:"Red Lentil Tadka Dal",c:"Indian",m:"Dinner",t:40,v:1,i:[
 [150,"g","dried red lentils","rinsed"],[800,"ml","water"],[0.5,"tsp","ground turmeric"],[1,"tbsp","ginger","grated"],[2,"tbsp","garlic-infused oil"],[1,"tsp","cumin seeds"],
 [1,"tsp","mustard seeds"],[2,"","dried chilli"],[1,"pinch","asafoetida"],[130,"g","tomato","diced"],[1,"handful","coriander"],[0.5,"","lemon"],[150,"g","basmati rice"]],
 s:["Simmer the lentils, water, turmeric and ginger for 25 minutes, whisking now and then, until creamy. Season.","Cook the rice.","For the tadka, heat the oil and add the mustard and cumin seeds, chillies and asafoetida until they pop, then the tomato for 2 minutes.","Pour the sizzling tadka over the dal and finish with coriander and lemon."],
 tip:"There's no onion or garlic here, so lentils are the only high-FODMAP ingredient. That makes it a clean GOS challenge."},

{n:"Black Bean & Sweet Potato Chilli",c:"Mexican",m:"Dinner",t:50,v:1,i:[
 [2,"tbsp","olive oil"],[1,"","onion","diced"],[2,"clove","garlic"],[300,"g","sweet potato","cubed"],[240,"g","canned black beans","drained"],[2,"tsp","ground cumin"],
 [2,"tsp","smoked paprika"],[1,"tsp","dried oregano"],[1,"tsp","chilli powder"],[180,"g","canned tomatoes"],[300,"ml","vegetable stock"],[1,"","lime"],
 [1,"handful","coriander"],[60,"g","avocado"],[150,"g","long-grain rice"]],
 s:["Soften the onion in the oil for 8 minutes, then add the garlic and spices for 1 minute.","Add the sweet potato, tomatoes, stock and beans and simmer for 25 minutes until thick.","Cook the rice.","Season the chilli and add lime juice. Serve with rice, avocado and coriander."]},

{n:"Spaghetti al Pomodoro with Fresh Garlic",c:"Italian",m:"Dinner",t:25,v:1,i:[
 [180,"g","wheat pasta","spaghetti"],[3,"clove","garlic","thinly sliced"],[3,"tbsp","olive oil"],[180,"g","canned tomatoes"],[1,"handful","basil"],[0.25,"tsp","chilli flakes"],[null,"","salt","to taste"]],
 s:["Cook the pasta in well-salted water.","Gently sizzle the garlic and chilli in the oil until just golden, then add the tomatoes and simmer for 10 minutes.","Toss the pasta into the sauce with a splash of pasta water and the torn basil."],
 tip:"Wheat and garlic are both fructans, so this is a straightforward fructan challenge."},

{n:"Mushroom Stroganoff",c:"Russian",m:"Dinner",t:35,v:0,i:[
 [20,"g","butter"],[1,"tbsp","olive oil"],[1,"","onion","sliced"],[2,"clove","garlic"],[400,"g","button mushrooms","sliced"],[2,"tsp","paprika"],[1,"tsp","dijon mustard"],
 [250,"ml","vegetable stock"],[150,"g","sour cream"],[1,"handful","parsley"],[180,"g","gluten-free pasta","pappardelle or similar"]],
 s:["Cook the onion in the butter and oil for 6 minutes, then add the garlic.","Turn up the heat and fry the mushrooms until browned, about 8 minutes. Stir in the paprika.","Add the stock and mustard and simmer for 5 minutes, then stir in the sour cream off the heat.","Serve over pasta with parsley."]},

{n:"Roast Cauliflower Steaks with Romesco",c:"Spanish",m:"Dinner",t:45,v:1,i:[
 [500,"g","cauliflower","cut into thick steaks"],[4,"tbsp","olive oil"],[1,"tsp","smoked paprika"],[160,"g","red capsicum","roasted"],[40,"g","almonds","toasted"],
 [1,"clove","garlic"],[1,"tbsp","red wine vinegar"],[1,"tbsp","tomato paste"],[160,"g","canned chickpeas","drained"],[1,"handful","parsley"],[null,"","salt","to taste"]],
 s:["Heat the oven to 220°C. Brush the cauliflower and chickpeas with 2 tbsp oil and the paprika and roast for 25 minutes, turning once.","Blend the capsicum, almonds, garlic, vinegar, tomato paste, the rest of the oil and salt into a romesco.","Spread romesco on plates and top with the cauliflower, chickpeas and parsley."]},

{n:"Mango Sticky Rice",c:"Thai",m:"Dessert",t:40,v:1,i:[
 [150,"g","sticky rice (glutinous)","soaked 1 hour or more"],[200,"ml","coconut milk"],[2,"tbsp","brown sugar"],[null,"","salt","a pinch"],[1,"","mango","sliced"],[1,"tsp","sesame seeds","toasted"]],
 s:["Steam the soaked rice for 20–25 minutes until tender.","Warm the coconut milk, sugar and salt. Stir two-thirds into the hot rice and leave for 10 minutes to soak in.","Serve with mango, the rest of the coconut sauce and sesame seeds."]},

{n:"Spinach & Feta Filo Pie",c:"Greek",m:"Dinner",t:60,v:0,i:[
 [300,"g","spinach"],[1,"","onion","finely chopped"],[150,"g","feta"],[150,"g","ricotta"],[1,"handful","dill"],[1,"handful","mint"],[1,"","lemon","zested"],
 [6,"sheet","filo pastry"],[40,"g","butter","melted"]],
 s:["Heat the oven to 190°C. Soften the onion in a little butter, then wilt the spinach and squeeze it dry.","Mix with the feta, ricotta, herbs, lemon zest and pepper. The ricotta binds it without egg.","Layer 3 buttered filo sheets in a small dish, add the filling and top with the remaining buttered sheets, scrunched.","Bake for 35 minutes until deep golden."]},

{n:"Stovetop Mac & Cheese",c:"American",m:"Dinner",t:25,v:0,i:[
 [180,"g","gluten-free pasta","macaroni"],[30,"g","butter"],[2,"tbsp","gluten-free flour"],[400,"ml","milk (regular cow's)"],[120,"g","cheddar","grated"],
 [1,"tsp","dijon mustard"],[null,"","salt","to taste"],[1,"pinch","smoked paprika"],[100,"g","broccoli","florets"]],
 s:["Cook the pasta, adding the broccoli for the last 3 minutes.","Melt the butter, stir in the flour for 1 minute, then whisk in the milk and simmer until thick.","Stir in the cheese and mustard off the heat, then fold in the pasta and broccoli. Dust with paprika."],
 tip:"Gluten-free pasta means only the dairy is being tested, so this is a lactose challenge."},

{n:"Loaded Guacamole Nachos",c:"Mexican",m:"Snack",t:20,v:1,i:[
 [100,"g","corn chips"],[250,"g","avocado"],[1,"","lime"],[130,"g","tomato","diced"],[1,"handful","coriander"],[1,"","green chilli"],[2,"stalk","spring onion greens"]],
 s:["Mash the avocado with lime juice, salt, chilli and half the coriander.","Spread the chips on a platter, spoon over the guacamole and top with tomato, spring onion and the rest of the coriander."],
 tip:"A big portion of avocado makes this a sorbitol challenge."},

{n:"Honey-Roasted Carrots with Halloumi & Quinoa",c:"Middle Eastern",m:"Dinner",t:40,v:0,i:[
 [500,"g","carrot","halved lengthways"],[2,"tbsp","honey"],[1,"tsp","ground cumin"],[1,"tbsp","olive oil"],[80,"g","halloumi","sliced"],[150,"g","quinoa"],[60,"g","spinach"],
 [1,"","lemon"],[1,"handful","mint"],[2,"tbsp","tahini"]],
 s:["Heat the oven to 200°C. Roast the carrots with the oil and cumin for 20 minutes, then toss with the honey and roast for 10 more.","Simmer the quinoa in 300 ml water for 12–15 minutes.","Fry the halloumi until golden.","Toss the quinoa with spinach and lemon juice, top with carrots and halloumi, and drizzle with tahini loosened with lemon juice."]},

{n:"Cashew Vegetable Korma",c:"Indian",m:"Dinner",t:45,v:1,i:[
 [80,"g","cashews","soaked in hot water"],[1,"","onion"],[2,"clove","garlic"],[1,"tbsp","ginger"],[2,"tbsp","vegetable oil"],[1,"tsp","garam masala"],[1,"tsp","ground coriander"],
 [0.5,"tsp","ground turmeric"],[1,"stick","cinnamon"],[300,"g","potato","cubed"],[1,"","carrot","cubed"],[100,"g","green beans"],[200,"ml","coconut milk"],
 [200,"ml","water"],[150,"g","basmati rice"],[1,"handful","coriander"]],
 s:["Blend the drained cashews with 100 ml of the water until silky.","Cook the onion in the oil for 8 minutes, then add the garlic, ginger and spices.","Add the potato, carrot and the rest of the water and simmer for 12 minutes, then add the beans, coconut milk and cashew cream for 8 minutes.","Serve with rice and coriander."]},

{n:"Classic Hummus Plate with Pita",c:"Lebanese",m:"Lunch",t:15,v:1,i:[
 [240,"g","canned chickpeas","drained"],[2,"tbsp","tahini"],[1,"clove","garlic"],[1,"","lemon"],[3,"tbsp","olive oil"],[45,"ml","water","ice-cold"],[0.5,"tsp","ground cumin"],
 [2,"","pita bread (wheat)"],[1,"","carrot","sticks"],[100,"g","cucumber","sticks"],[80,"g","red capsicum","strips"],[1,"pinch","paprika"]],
 s:["Blend the chickpeas, tahini, garlic, lemon juice, cumin and salt, streaming in the cold water until very smooth.","Spread on a plate, swirl, drizzle with olive oil and dust with paprika.","Serve with warm pita and vegetable sticks."]},

{n:"Apple & Blackberry Crumble",c:"British",m:"Dessert",t:50,v:1,i:[
 [2,"","apple","peeled and chopped"],[100,"g","blackberries"],[1,"tbsp","maple syrup"],[0.5,"tsp","ground cinnamon"],[60,"g","rolled oats"],[40,"g","gluten-free flour"],
 [40,"g","brown sugar"],[40,"g","coconut oil","melted"]],
 s:["Heat the oven to 190°C. Toss the fruit with the maple syrup and cinnamon in a small dish.","Rub the oats, flour, sugar and oil into a crumble and scatter it over.","Bake for 30 minutes until bubbling."]},

{n:"Mushroom & Leek Risotto",c:"Italian",m:"Dinner",t:45,v:0,i:[
 [1,"tbsp","olive oil"],[20,"g","butter"],[100,"g","leek (white part)","sliced"],[250,"g","button mushrooms","sliced"],[1,"clove","garlic"],[160,"g","arborio rice"],
 [60,"ml","white wine"],[800,"ml","vegetable stock","hot"],[1,"tsp","dried thyme"],[40,"g","vegetarian parmesan"],[1,"handful","parsley"]],
 s:["Fry the mushrooms in the oil until golden and set aside.","Soften the leek and garlic in the butter, add the rice and stir, then add the wine.","Add the stock a ladle at a time, stirring, for about 18 minutes.","Fold in the mushrooms, thyme and parmesan. Rest for 2 minutes and finish with parsley."]},

{n:"Mango Lassi",c:"Indian",m:"Snack",t:5,v:0,i:[
 [1,"","mango","flesh only"],[250,"g","natural yoghurt (regular)"],[100,"ml","milk (regular cow's)"],[1,"tsp","honey"],[0.25,"tsp","ground cardamom"]],
 s:["Blend everything with a handful of ice until frothy."]},

{n:"Kimchi Fried Rice with Tofu",c:"Korean",m:"Dinner",t:25,v:1,i:[
 [150,"g","jasmine rice","cooked the day before"],[150,"g","kimchi","chopped"],[200,"g","firm tofu","diced"],[1,"tbsp","gochugaru"],[1,"tbsp","soy sauce"],[1,"tsp","sesame oil"],
 [1,"tbsp","vegetable oil"],[2,"stalk","spring onion greens"],[1,"sheet","nori","shredded"],[1,"tsp","sesame seeds"]],
 s:["Fry the tofu in the oil until golden.","Add the kimchi and gochugaru and fry for 3 minutes.","Add the cold rice and soy sauce and fry over high heat, pressing down, until crisp in places.","Finish with sesame oil and top with spring onion, nori and sesame."]},
];
