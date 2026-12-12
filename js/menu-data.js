/* ==========================================================================
   Marlow & Fig — Menu data (shared by menu.html, qr-menu.html and order.html)
   All dishes, descriptions and prices (USD) are fictional demo content.
   tag:  "best" = Guest Favorite, "chef" = Chef's Pick
   diet: "vg" vegan · "v" vegetarian · "gf" gluten-free · "df" dairy-free
         "n" contains tree nuts or peanuts
   (Vegan dishes are also vegetarian; that is filled in automatically below.)
   ========================================================================== */
window.MF_MENU = {
  categories: [
    { id: "small-plates", name: "Small Plates", icon: "fa-fire-burner", blurb: "Made for sharing, or not. We won't judge." },
    { id: "soups-salads", name: "Soups & Salads", icon: "fa-bowl-food", blurb: "Bright, seasonal and made fresh every morning." },
    { id: "mains", name: "From the Kitchen", icon: "fa-drumstick-bite", blurb: "Wood-grill and oven plates with Texas produce." },
    { id: "pizza-pasta", name: "Pizza & Pasta", icon: "fa-pizza-slice", blurb: "Naturally leavened dough and fresh pasta." },
    { id: "global", name: "Global Kitchen", icon: "fa-bowl-rice", blurb: "Bowls, broths and dumplings from further afield." },
    { id: "burgers", name: "Burgers", icon: "fa-burger", blurb: "Served with hand-cut fries or a side salad." },
    { id: "desserts", name: "Desserts", icon: "fa-ice-cream", blurb: "Baked in-house by our pastry team." },
    { id: "drinks", name: "Drinks", icon: "fa-martini-glass-citrus", blurb: "Cocktails, zero-proof sips and coffee." }
  ],
  dishes: [
    // Small Plates
    { cat: "small-plates", name: "Queso & Chips Board", desc: "Smoky green-chile queso, pico de gallo, guacamole and warm tortilla chips. Built for the table.", price: 14, diet: ["v", "gf"], tag: "best", img: "assets/images/food/table-spread-of-dishes-for-600.webp" },
    { cat: "small-plates", name: "Hot Honey Chicken Wings", desc: "Crispy wings tossed in harissa hot honey with toasted sesame and pickled jalapeño.", price: 16, diet: ["gf", "df"], img: "assets/images/food/harissa-grilled-chicken-wings-640.webp" },
    { cat: "small-plates", name: "Hill Country Chicken Skewers", desc: "Wood-grilled chicken thigh, garlic toum and charred spring onion.", price: 15, diet: ["gf", "df"], tag: "chef", img: "assets/images/food/smoky-chicken-skewers-640.webp" },
    { cat: "small-plates", name: "Garden Mezze Board", desc: "Hummus, roasted vegetables, Castelvetrano olives, za'atar oil and warm pita.", price: 15, diet: ["vg", "df"], img: "assets/images/food/garden-mezze-bowl-640.webp" },
    { cat: "small-plates", name: "Heirloom Tomato Bruschetta", desc: "Three ways on grilled sourdough: tomato and basil, mushroom and thyme, pistachio pesto ricotta.", price: 13, diet: ["v", "n"], img: "assets/images/food/classic-bruschetta-trio-640.webp" },
    { cat: "small-plates", name: "Steamed Garden Dumplings", desc: "Water chestnut, bok choy and shiitake dumplings with black-vinegar chili oil.", price: 14, diet: ["vg", "df"], img: "assets/images/food/crystal-veg-dumplings-640.webp" },

    // Soups & Salads
    { cat: "soups-salads", name: "Roasted Tomato Soup", desc: "Slow-roasted vine tomatoes, basil and a swirl of crème fraîche. Grilled cheese soldiers on the side.", price: 10, diet: ["v"], img: "assets/images/food/roasted-tomato-and-basil-soup-640.webp" },
    { cat: "soups-salads", name: "Chicken & Herb Broth", desc: "Clear, restorative chicken broth with lemon, cilantro and shredded roast chicken.", price: 11, diet: ["gf", "df"], img: "assets/images/food/lemon-coriander-chicken-soup-640.webp" },
    { cat: "soups-salads", name: "Harvest Grain Bowl", desc: "Quinoa, roasted sweet potato, avocado, chickpeas, toasted almonds and tahini dressing.", price: 17, diet: ["vg", "gf", "df", "n"], tag: "best", img: "assets/images/food/urban-buddha-bowl-640.webp" },
    { cat: "soups-salads", name: "Grilled Chicken Caesar", desc: "Little gem lettuce, aged parmesan, sourdough croutons and our anchovy Caesar dressing.", price: 18, diet: [], img: "assets/images/food/grilled-chicken-caesar-640.webp" },
    { cat: "soups-salads", name: "Greek Village Salad", desc: "Cucumber, cherry tomato, Kalamata olives, barrel-aged feta and oregano vinaigrette.", price: 15, diet: ["v", "gf"], img: "assets/images/food/mediterranean-greek-salad-640.webp" },
    { cat: "soups-salads", name: "Beet & Citrus Salad", desc: "Roasted beets, blood orange, peppery greens and candied Texas pecans with honey-mustard.", price: 15, diet: ["v", "gf", "n"], img: "assets/images/food/rainbow-garden-salad-640.webp" },

    // From the Kitchen
    { cat: "mains", name: "Herb-Crusted Salmon", desc: "Faroe Islands salmon, lemon beurre blanc, crushed potatoes and sautéed greens.", price: 34, diet: ["gf"], tag: "chef", img: "assets/images/food/herb-crusted-grilled-salmon-640.webp" },
    { cat: "mains", name: "Peppercorn Ribeye", desc: "14 oz Texas ribeye off the oak grill, green peppercorn jus, whipped potatoes and roasted carrots.", price: 48, diet: ["gf"], tag: "best", img: "assets/images/food/peppercorn-tenderloin-steak-640.webp" },
    { cat: "mains", name: "Roast Half Chicken", desc: "Brined half chicken roasted with herbes de Provence, garlic confit and pan jus.", price: 29, diet: ["gf", "df"], img: "assets/images/food/roast-chicken-proven-al-640.webp" },
    { cat: "mains", name: "Gulf Fish Coconut Curry", desc: "Gulf snapper simmered in coconut, lemongrass and lime leaf. With jasmine rice.", price: 31, diet: ["gf", "df"], img: "assets/images/food/malabar-fish-curry-640.webp" },
    { cat: "mains", name: "Grilled Halloumi Steak", desc: "Thick-cut halloumi with herb butter, mushroom jus and charred seasonal vegetables.", price: 24, diet: ["v", "gf"], img: "assets/images/food/grilled-cottage-cheese-steak-640.webp" },

    // Pizza & Pasta
    { cat: "pizza-pasta", name: "Wood-Fired Margherita", desc: "San Marzano tomato, fresh mozzarella, basil and extra-virgin olive oil.", price: 18, diet: ["v"], tag: "best", img: "assets/images/food/wood-fired-margherita-640.webp" },
    { cat: "pizza-pasta", name: "Pepperoni & Hot Honey", desc: "Cup-and-char pepperoni, mozzarella, Calabrian chili and local wildflower honey.", price: 21, diet: [], img: "assets/images/food/spicy-pepperoni-pizza-640.webp" },
    { cat: "pizza-pasta", name: "Truffle Mushroom Pizza", desc: "Roasted wild mushrooms, truffle oil, caramelized onion and smoked scamorza.", price: 23, diet: ["v"], tag: "chef", img: "assets/images/food/truffle-mushroom-pizza-640.webp" },
    { cat: "pizza-pasta", name: "Penne Arrabbiata", desc: "Penne in a fiery garlic, chili and slow-cooked tomato sauce. Gluten-free pasta available.", price: 19, diet: ["vg", "df"], img: "assets/images/food/penne-arrabbiata-640.webp" },
    { cat: "pizza-pasta", name: "Chicken Alfredo", desc: "Fresh fettuccine, parmesan cream, grilled chicken and cracked black pepper.", price: 24, diet: [], img: "assets/images/food/creamy-chicken-alfredo-640.webp" },
    { cat: "pizza-pasta", name: "Spaghetti Aglio e Olio", desc: "Garlic, chili flakes, parsley and our best olive oil. Simple and perfect.", price: 18, diet: ["vg", "df"], img: "assets/images/food/spaghetti-aglio-e-olio-640.webp" },

    // Global Kitchen
    { cat: "global", name: "Chicken Shoyu Ramen", desc: "Rich chicken broth, ramen noodles, jammy egg, nori and scallion.", price: 22, diet: ["df"], tag: "chef", img: "assets/images/food/tokyo-chicken-ramen-640.webp" },
    { cat: "global", name: "Ahi Tuna Poke Bowl", desc: "Sushi rice, marinated ahi, edamame, cucumber, avocado and sesame-tamari dressing.", price: 24, diet: ["gf", "df"], img: "assets/images/food/asian-poke-bowl-640.webp" },
    { cat: "global", name: "Salmon Avocado Roll", desc: "Eight pieces of salmon and avocado uramaki with wasabi and pickled ginger.", price: 21, diet: ["gf", "df"], img: "assets/images/food/salmon-avocado-sushi-roll-640.webp" },
    { cat: "global", name: "Thai Basil Noodles", desc: "Wok-tossed noodles with Thai basil, chili and crunchy vegetables. Add tofu or shrimp.", price: 18, diet: ["vg", "df", "n"], img: "assets/images/food/chilli-basil-noodles-640.webp" },
    { cat: "global", name: "Garlic Fried Rice", desc: "Jasmine rice with crispy garlic, seasonal vegetables and scallion.", price: 15, diet: ["vg", "gf", "df"], img: "assets/images/food/burnt-garlic-fried-rice-640.webp" },

    // Burgers
    { cat: "burgers", name: "The Marlow Burger", desc: "Two smashed Texas Wagyu patties, aged cheddar, caramelized onion and chipotle aioli on brioche.", price: 21, diet: [], tag: "best", img: "assets/images/food/the-urban-gourmet-burger-640.webp" },
    { cat: "burgers", name: "Black Bean Burger", desc: "Smoky black bean and sweet potato patty, avocado, tomato and vegan aioli.", price: 18, diet: ["vg", "df"], img: "assets/images/food/classic-veg-burger-640.webp" },

    // Desserts
    { cat: "desserts", name: "Chocolate Fudge Cake", desc: "Warm, gooey dark chocolate cake with Madagascar vanilla bean ice cream.", price: 12, diet: ["v"], tag: "best", img: "assets/images/food/belgian-chocolate-fudge-cake-640.webp" },
    { cat: "desserts", name: "Classic Tiramisu", desc: "Espresso-soaked ladyfingers layered with mascarpone cream and cocoa.", price: 12, diet: ["v"], tag: "chef", img: "assets/images/food/classic-tiramisu-640.webp" },
    { cat: "desserts", name: "New York Cheesecake", desc: "Baked vanilla cheesecake with a Texas berry compote.", price: 11, diet: ["v"], img: "assets/images/food/berry-cheesecake-640.webp" },
    { cat: "desserts", name: "Gelato & Sorbet Trio", desc: "Three scoops: pistachio, dark chocolate and peach sorbet (vegan on request).", price: 10, diet: ["v", "gf", "n"], img: "assets/images/food/artisanal-gelato-trio-640.webp" },
    { cat: "desserts", name: "Cinnamon Sugar Doughnuts", desc: "Warm mini doughnuts with salted caramel and chocolate dipping sauces.", price: 10, diet: ["v"], img: "assets/images/food/glazed-doughnut-platter-640.webp" },
    { cat: "desserts", name: "Yogurt & Berry Parfait", desc: "Greek yogurt, house almond granola, local honey and fresh berries.", price: 9, diet: ["v", "n"], img: "assets/images/food/berry-yoghurt-parfait-640.webp" },

    // Drinks
    { cat: "drinks", name: "Austin Sunset", desc: "Blood orange, passion fruit, grenadine and soda. Our signature zero-proof drink.", price: 9, diet: ["vg", "gf", "df"], tag: "best", img: "assets/images/food/urban-sunset-mocktail-640.webp" },
    { cat: "drinks", name: "Garden Mojito", desc: "Fresh mint, lime and soda over crushed ice. Add Texas rum for $4.", price: 9, diet: ["vg", "gf", "df"], img: "assets/images/food/virgin-mojito-640.webp" },
    { cat: "drinks", name: "Sparkling Berry Cooler", desc: "Muddled berries, lemon and rosemary topped with sparkling water.", price: 9, diet: ["vg", "gf", "df"], tag: "chef", img: "assets/images/food/sparkling-berry-cooler-640.webp" },
    { cat: "drinks", name: "Cold-Pressed Juice", desc: "Ask your server about today's pressing. No added sugar.", price: 8, diet: ["vg", "gf", "df"], img: "assets/images/food/cold-pressed-seasonal-juice-640.webp" },
    { cat: "drinks", name: "Cappuccino", desc: "Double shot from our local roaster with velvety milk. Oat milk available.", price: 5, diet: ["v", "gf"], img: "assets/images/food/signature-cappuccino-640.webp" }
  ]
};

/* Labels, short codes and icons for each dietary flag (used everywhere) */
window.MF_DIET = {
  vg: { label: "Vegan", short: "VG", icon: "fa-seedling" },
  v: { label: "Vegetarian", short: "V", icon: "fa-leaf" },
  gf: { label: "Gluten-free", short: "GF", icon: "fa-wheat-awn-circle-exclamation" },
  df: { label: "Dairy-free", short: "DF", icon: "fa-cow" },
  n: { label: "Contains nuts", short: "N", icon: "fa-triangle-exclamation" }
};

// Stable id per dish (used by the QR shortlist and the order cart),
// and vegan dishes are always vegetarian too.
window.MF_MENU.dishes.forEach((d) => {
  d.id = d.name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (d.diet.includes("vg") && !d.diet.includes("v")) d.diet.push("v");
});

/* Badges for a dish, as HTML. Order: VG/V, GF, DF, then the nut warning. */
window.MF_DIET_BADGES = function (d, opts) {
  const order = ["vg", "v", "gf", "df", "n"];
  const has = (k) => d.diet.includes(k);
  const keys = order.filter((k) => has(k) && !(k === "v" && has("vg")));
  const small = opts && opts.small;
  return `<span class="diet-badges${small ? " sm" : ""}">${keys.map((k) => {
    const m = window.MF_DIET[k];
    return `<span class="dbadge dbadge-${k}" title="${m.label}" aria-label="${m.label}" role="img">${m.short}</span>`;
  }).join("")}</span>`;
};
