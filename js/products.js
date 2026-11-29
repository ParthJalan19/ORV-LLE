// ORVÉLLE Maison de Parfum - Product Catalog
const PRODUCTS = [
  {
    "id": "glory-oud",
    "name": "Glory Oud",
    "tagline": "The Crown Jewel of Royal Cambodian Agarwood",
    "category": "oud",
    "categoryName": "Royal Ouds & Woods",
    "price": 185,
    "rating": 4.98,
    "reviewsCount": 248,
    "image": "assets/bottles_transparent/glory-oud.png",
    "badge": "Maison Signature",
    "concentration": "Extrait de Parfum (35%)",
    "mood": [
      "regal",
      "commanding"
    ],
    "occasion": [
      "evening",
      "gala",
      "signature"
    ],
    "notes": {
      "top": "Rare Golden Saffron, Bergamot Calabra, Nutmeg",
      "heart": "Aged Cambodian Oud, Bulgarian Damask Rose, Labdanum",
      "base": "Golden Amber, Smoked Cedar, Benzoin Tears, Velvet Musk"
    },
    "metrics": {
      "longevity": 96,
      "sillage": 92,
      "intensity": 95
    },
    "longevityText": "18+ Hours Longevity",
    "sillageText": "Heavy Majestic Sillage",
    "desc": "Crafted around an opulent 30-year wild harvest Cambodian Oud, Glory Oud wraps the wearer in an intoxicating aura of liquid gold, smoky resins, and velvet rose petals. An aristocratic statement of absolute presence."
  },
  {
    "id": "ice-breeze",
    "name": "Ice Breeze",
    "tagline": "Glacial Crispness Meets Mediterranean Azure",
    "category": "fresh",
    "categoryName": "Fresh Aquatic & Citrus",
    "price": 165,
    "rating": 4.92,
    "reviewsCount": 176,
    "image": "assets/bottles_transparent/ice-breeze.png",
    "badge": "Summer Bestseller",
    "concentration": "Eau de Parfum Intense",
    "mood": [
      "fresh",
      "uplifting"
    ],
    "occasion": [
      "daily",
      "summer"
    ],
    "notes": {
      "top": "Frosted Mint, Italian Lemon, Sea Salt Crushed Minerals",
      "heart": "Crisp Marine Ozone, Neroli Petals, Blue Lotus",
      "base": "White Ambergris, Sun-Bleached Driftwood, Pure Musk"
    },
    "metrics": {
      "longevity": 86,
      "sillage": 84,
      "intensity": 82
    },
    "longevityText": "12+ Hours Longevity",
    "sillageText": "Radiant Cool Breeze",
    "desc": "A crystalline shockwave of alpine breezes over sunlit Mediterranean waters. Refreshing, magnetic, and effortlessly sophisticated for the modern nomad."
  },
  {
    "id": "creed-aventus",
    "name": "Creed Aventus",
    "tagline": "The Triumphant Anthem of Victory and Ambition",
    "category": "signature",
    "categoryName": "Signature Reserve",
    "price": 195,
    "rating": 4.97,
    "reviewsCount": 312,
    "image": "assets/bottles_transparent/creed-aventus.png",
    "badge": "Iconic Legend",
    "concentration": "Extrait de Parfum",
    "mood": [
      "commanding",
      "confident"
    ],
    "occasion": [
      "signature",
      "evening"
    ],
    "notes": {
      "top": "Blackcurrant, Smoky Pineapple, French Apple, Bergamot",
      "heart": "Birch Tar, Moroccan Jasmine, Patchouli Leaves, Rose",
      "base": "Oakmoss Absolute, Ambergris, Bourbon Vanilla, Musk"
    },
    "metrics": {
      "longevity": 94,
      "sillage": 90,
      "intensity": 92
    },
    "longevityText": "16+ Hours Longevity",
    "sillageText": "Commanding Presence",
    "desc": "Celebration of strength, visionary conquest, and untamed elegance. A luminous opening of crisp smoky fruits drying down to regal birch and rare grey ambergris."
  },
  {
    "id": "dubai-gold",
    "name": "Dubai Gold",
    "tagline": "Liquid 24-Karat Opulence from Arabian Palaces",
    "category": "oriental",
    "categoryName": "Oriental & Spiced Elixirs",
    "price": 210,
    "rating": 4.99,
    "reviewsCount": 194,
    "image": "assets/bottles_transparent/dubai-gold.png",
    "badge": "Private Vault",
    "concentration": "Pure Extrait de Parfum",
    "mood": [
      "regal",
      "sensual"
    ],
    "occasion": [
      "gala",
      "evening"
    ],
    "notes": {
      "top": "Persian Saffron, Cardamom Pods, Dates & Candied Orange",
      "heart": "Taif Rose, Smoked Cinnamon, Frankincense tears",
      "base": "Liquid Amber Resin, Madagascar Vanilla, Sandalwood, Oud"
    },
    "metrics": {
      "longevity": 98,
      "sillage": 95,
      "intensity": 97
    },
    "longevityText": "20+ Hours Longevity",
    "sillageText": "Hypnotic Palace Sillage",
    "desc": "Dripping in warm honeyed resins, precious spice caravans, and golden woods. Dubai Gold is pure unadulterated luxury bottled in an extrait of unmatched decadence."
  },
  {
    "id": "chanel-blue",
    "name": "Chanel Blue",
    "tagline": "Midnight Sapphire Sophistication and Charisma",
    "category": "signature",
    "categoryName": "Signature Reserve",
    "price": 175,
    "rating": 4.91,
    "reviewsCount": 188,
    "image": "assets/bottles_transparent/chanel-blue.png",
    "badge": "Bestseller",
    "concentration": "Eau de Parfum Intense",
    "mood": [
      "confident",
      "fresh"
    ],
    "occasion": [
      "daily",
      "evening"
    ],
    "notes": {
      "top": "Grapefruit Zest, Pink Pepper, Peppermint, Lemon",
      "heart": "Ginger Root, Iso E Super, Nutmeg, Jasmine Sambac",
      "base": "New Caledonian Sandalwood, Incense, Cedarwood, White Musk"
    },
    "metrics": {
      "longevity": 90,
      "sillage": 88,
      "intensity": 87
    },
    "longevityText": "14+ Hours Longevity",
    "sillageText": "Magnetic Seduction",
    "desc": "The boundless spirit of evening freedom. A dynamic aromatic-woody trail that captivates effortlessly from dusk till dawn."
  },
  {
    "id": "dubai-bombshell",
    "name": "Dubai Bombshell",
    "tagline": "Hypnotic Florals Kissed by Desert Sunsets",
    "category": "floral",
    "categoryName": "Floral & Sweet Sophistication",
    "price": 170,
    "rating": 4.94,
    "reviewsCount": 225,
    "image": "assets/bottles_transparent/dubai-bombshell.png",
    "badge": "Femme Fatale",
    "concentration": "Eau de Parfum",
    "mood": [
      "sensual",
      "uplifting"
    ],
    "occasion": [
      "date",
      "evening"
    ],
    "notes": {
      "top": "Purple Passionfruit, Sparkling Mandarin, Sunlit Peony",
      "heart": "Vanilla Orchid, Shangri-la Peony, Night Jasmine",
      "base": "Warm Blonde Woods, Sheer Amber, Golden Musk"
    },
    "metrics": {
      "longevity": 91,
      "sillage": 89,
      "intensity": 88
    },
    "longevityText": "14+ Hours Longevity",
    "sillageText": "Sensual Velvet Trail",
    "desc": "A vibrant, seductive bouquet that turns every corridor into a private runway. Sweet, radiant, and irresistibly intoxicating."
  },
  {
    "id": "poison-wax",
    "name": "Poison Wax",
    "tagline": "The Enigmatic Red Potion of Fatal Allure",
    "category": "oriental",
    "categoryName": "Oriental & Spiced Elixirs",
    "price": 185,
    "rating": 4.93,
    "reviewsCount": 146,
    "image": "assets/bottles_transparent/poison-wax.png",
    "badge": "Forbidden Elixir",
    "concentration": "Extrait de Parfum",
    "mood": [
      "sensual",
      "commanding"
    ],
    "occasion": [
      "evening",
      "date"
    ],
    "notes": {
      "top": "Bitter Almond, Wild Pimento, Star Anise",
      "heart": "Dark Plum Liqueur, Black Jasmine, Beeswax Absolute",
      "base": "Dark Bourbon Vanilla, Jacaranda Wood, Smoked Tonka Bean"
    },
    "metrics": {
      "longevity": 95,
      "sillage": 93,
      "intensity": 94
    },
    "longevityText": "16+ Hours Longevity",
    "sillageText": "Intoxicating Mystery",
    "desc": "A dangerous elixir born in the shadows. Velvety, honeyed beeswax melts into bitter almonds and dark crimson plums for an unforgettable, spellbinding trail."
  },
  {
    "id": "ombre-leather-oud",
    "name": "Ombr\u00e9 Leather Oud",
    "tagline": "Untamed Black Tuscan Leather Encased in Wild Amber",
    "category": "oud",
    "categoryName": "Royal Ouds & Woods",
    "price": 190,
    "rating": 4.96,
    "reviewsCount": 210,
    "image": "assets/bottles_transparent/ombre-leather-oud.png",
    "badge": "Haute Parfumerie",
    "concentration": "Extrait de Parfum",
    "mood": [
      "commanding",
      "regal"
    ],
    "occasion": [
      "evening",
      "signature"
    ],
    "notes": {
      "top": "Black Cardamom, Violet Leaf, Saffron Essence",
      "heart": "Full-Grain Tuscan Leather, Jasmine Sambac, Orris Root",
      "base": "Smoky Birch Oud, White Moss, Patchouli, Amber"
    },
    "metrics": {
      "longevity": 97,
      "sillage": 94,
      "intensity": 96
    },
    "longevityText": "18+ Hours Longevity",
    "sillageText": "Enormous Leather Signature",
    "desc": "Tactile, sensual, and raw yet tailored. The rich patina of weathered black leather infused with dark resins and desert stillness."
  },
  {
    "id": "gucci-flora",
    "name": "Gucci Flora",
    "tagline": "An Enchanting Garden of Sun-Drenched Blossoms",
    "category": "floral",
    "categoryName": "Floral & Sweet Sophistication",
    "price": 165,
    "rating": 4.89,
    "reviewsCount": 162,
    "image": "assets/bottles_transparent/gucci-flora.png",
    "badge": "Romantic Signature",
    "concentration": "Eau de Parfum",
    "mood": [
      "uplifting",
      "fresh"
    ],
    "occasion": [
      "daily",
      "celebration"
    ],
    "notes": {
      "top": "Pear Blossom, Italian Mandarin, Red Berries",
      "heart": "White Gardenia, Solar Jasmine Grandiflorum, Frangipani",
      "base": "Brown Sugar Accord, Patchouli, Cashmeran Woods"
    },
    "metrics": {
      "longevity": 88,
      "sillage": 86,
      "intensity": 84
    },
    "longevityText": "13+ Hours Longevity",
    "sillageText": "Delicate Sweet Radiance",
    "desc": "Joyful, vibrant floral fantasy centered on the elusive White Gardenia. Uplifting and full of whimsical grace."
  },
  {
    "id": "armani-passion",
    "name": "Armani Passion",
    "tagline": "A Crimson Declaration of Unstoppable Desire",
    "category": "oriental",
    "categoryName": "Oriental & Spiced Elixirs",
    "price": 175,
    "rating": 4.91,
    "reviewsCount": 175,
    "image": "assets/bottles_transparent/armani-passion.png",
    "badge": "Passione Noir",
    "concentration": "Eau de Parfum Intense",
    "mood": [
      "sensual",
      "confident"
    ],
    "occasion": [
      "evening",
      "date"
    ],
    "notes": {
      "top": "Blackcurrant Nectar, Sparkling Pink Pepper, Pear",
      "heart": "Rose Centifolia, Heliotrope, Jasmine Petals",
      "base": "Vanilla Bean Infusion, Virginian Cedar, Orcanox"
    },
    "metrics": {
      "longevity": 92,
      "sillage": 90,
      "intensity": 91
    },
    "longevityText": "15+ Hours Longevity",
    "sillageText": "Fiery Velvet Radiance",
    "desc": "An uncompromising, powerful fragrance crafted for those of fiery passion and magnetic charisma."
  },
  {
    "id": "purple-oud",
    "name": "Purple Oud",
    "tagline": "Sparkling Saffron Meets Deep Violet Smoked Woods",
    "category": "oud",
    "categoryName": "Royal Ouds & Woods",
    "price": 195,
    "rating": 4.97,
    "reviewsCount": 180,
    "image": "assets/bottles_transparent/purple-oud.png",
    "badge": "Artisanal Reserve",
    "concentration": "Extrait de Parfum",
    "mood": [
      "regal",
      "sensual"
    ],
    "occasion": [
      "evening",
      "gala"
    ],
    "notes": {
      "top": "Wild Orange, Saffron Threads, Pink Peppercorn",
      "heart": "Imperial Violet Leaf, Damask Rose, Nutmeg",
      "base": "Precious Purple Oud Wood, Amber, Vetiver Haiti"
    },
    "metrics": {
      "longevity": 96,
      "sillage": 93,
      "intensity": 95
    },
    "longevityText": "18+ Hours Longevity",
    "sillageText": "Regal Smoked Aura",
    "desc": "A vibrant twist on traditional oud. Lively spices brighten deep purple woods into a shimmering, modern work of art."
  },
  {
    "id": "musk-safi",
    "name": "Musk Safi",
    "tagline": "Ethereal White Silk and Purity of the Orient",
    "category": "signature",
    "categoryName": "Signature Reserve",
    "price": 170,
    "rating": 4.95,
    "reviewsCount": 230,
    "image": "assets/bottles_transparent/musk-safi.png",
    "badge": "Clean Luxury",
    "concentration": "Extrait de Parfum",
    "mood": [
      "warm",
      "fresh",
      "sensual"
    ],
    "occasion": [
      "daily",
      "signature"
    ],
    "notes": {
      "top": "White Lily of the Valley, Sweet Almond Blossom",
      "heart": "Pure White Tahitian Musk, Iris Butter, Ambergris",
      "base": "Sandalwood Mysore, Powdery Amber, Cashmere Musk"
    },
    "metrics": {
      "longevity": 93,
      "sillage": 85,
      "intensity": 87
    },
    "longevityText": "15+ Hours Longevity",
    "sillageText": "Intimate Second-Skin Glow",
    "desc": "Soft as freshly fallen snow on warm cashmere. Musk Safi wraps the skin in a transcendent, clean, hypnotic glow that lingers endlessly."
  },
  {
    "id": "vampire-blood",
    "name": "Vampire Blood",
    "tagline": "Gothic Ruby Velvet and Intoxicating Night Cherries",
    "category": "oriental",
    "categoryName": "Oriental & Spiced Elixirs",
    "price": 185,
    "rating": 4.94,
    "reviewsCount": 159,
    "image": "assets/bottles_transparent/vampire-blood.png",
    "badge": "Cult Favorite",
    "concentration": "Extrait de Parfum",
    "mood": [
      "sensual",
      "commanding"
    ],
    "occasion": [
      "evening",
      "date"
    ],
    "notes": {
      "top": "Black Cherry Liqueur, Blood Orange, Bitter Almond",
      "heart": "Turkish Rose Absolute, Jasmine Sambac, Plum Pulp",
      "base": "Roasted Tonka, Peru Balsam, Sandalwood, Smoked Amber"
    },
    "metrics": {
      "longevity": 96,
      "sillage": 94,
      "intensity": 95
    },
    "longevityText": "17+ Hours Longevity",
    "sillageText": "Hypnotic Dark Trail",
    "desc": "Rich, dark, and utterly intoxicating. Succulent black cherries macerated in fine liqueurs and precious smoky woods."
  },
  {
    "id": "acqua-di-gio",
    "name": "Acqua Di Gio",
    "tagline": "The Mediterranean Soul of Sun, Wind, and Sea",
    "category": "fresh",
    "categoryName": "Fresh Aquatic & Citrus",
    "price": 160,
    "rating": 4.9,
    "reviewsCount": 198,
    "image": "assets/bottles_transparent/acqua-di-gio.png",
    "badge": "Timeless Essential",
    "concentration": "Eau de Parfum",
    "mood": [
      "fresh",
      "uplifting"
    ],
    "occasion": [
      "daily",
      "summer"
    ],
    "notes": {
      "top": "Calabrian Bergamot, Neroli, Green Tangerine",
      "heart": "Marine Notes, Jasmine, Rosemary, Persimmon",
      "base": "Indonesian Patchouli, Atlas Cedar, Amber, Musk"
    },
    "metrics": {
      "longevity": 87,
      "sillage": 85,
      "intensity": 83
    },
    "longevityText": "12+ Hours Longevity",
    "sillageText": "Breezy Sea Mist",
    "desc": "An aquatic icon evoking the rugged beauty of volcanic Pantelleria island bathed in midday sunlight."
  },
  {
    "id": "mexican-tobacco",
    "name": "Mexican Tobacco",
    "tagline": "Cured Honeyed Tobacco Leaves and Smoked Vanilla",
    "category": "oriental",
    "categoryName": "Oriental & Spiced Elixirs",
    "price": 190,
    "rating": 4.96,
    "reviewsCount": 167,
    "image": "assets/bottles_transparent/mexican-tobacco.png",
    "badge": "Private Blend",
    "concentration": "Extrait de Parfum",
    "mood": [
      "warm",
      "commanding"
    ],
    "occasion": [
      "evening",
      "winter"
    ],
    "notes": {
      "top": "Tobacco Leaf, Spiced Ginger, Coriander Seed",
      "heart": "Tonka Bean, Tobacco Blossom, Cacao Pod, Honey",
      "base": "Dried Fruit Accord, Rich Woods, Madagascar Vanilla"
    },
    "metrics": {
      "longevity": 97,
      "sillage": 92,
      "intensity": 94
    },
    "longevityText": "18+ Hours Longevity",
    "sillageText": "Warm Enveloping Glow",
    "desc": "Evoking vintage gentleman lounges with dark mahogany paneling and golden tumblers. Rich cured tobacco steeped in warm spice."
  },
  {
    "id": "merge-oud",
    "name": "Merge Oud",
    "tagline": "The Harmonious Fusion of Ancient East and Modern West",
    "category": "oud",
    "categoryName": "Royal Ouds & Woods",
    "price": 185,
    "rating": 4.93,
    "reviewsCount": 142,
    "image": "assets/bottles_transparent/merge-oud.png",
    "badge": "Artisanal Blend",
    "concentration": "Extrait de Parfum",
    "mood": [
      "regal",
      "warm"
    ],
    "occasion": [
      "evening",
      "signature"
    ],
    "notes": {
      "top": "Nutmeg, Lavender, Saffron",
      "heart": "Natural Agarwood (Oud), Cedarwood, Praline",
      "base": "Patchouli, Musk, Golden Ambergris"
    },
    "metrics": {
      "longevity": 95,
      "sillage": 91,
      "intensity": 93
    },
    "longevityText": "16+ Hours Longevity",
    "sillageText": "Velvety Rich Oud",
    "desc": "A magnificent meeting of Parisian perfumery finesse and Arabian agarwood mastery."
  },
  {
    "id": "club-de-nuit",
    "name": "Club De Nuit",
    "tagline": "Electrifying Nights Under Luminous City Skylines",
    "category": "signature",
    "categoryName": "Signature Reserve",
    "price": 170,
    "rating": 4.92,
    "reviewsCount": 214,
    "image": "assets/bottles_transparent/club-de-nuit.png",
    "badge": "Nightlife King",
    "concentration": "Pure Parfum",
    "mood": [
      "confident",
      "commanding"
    ],
    "occasion": [
      "evening",
      "night"
    ],
    "notes": {
      "top": "Lemon, Apple, Bergamot, Blackcurrant",
      "heart": "Birch, Jasmine, Rose",
      "base": "Ambergris, Musk, Patchouli, Vanilla"
    },
    "metrics": {
      "longevity": 95,
      "sillage": 93,
      "intensity": 94
    },
    "longevityText": "16+ Hours Longevity",
    "sillageText": "Magnetic Night Sillage",
    "desc": "An irresistible magnetic aura engineered to stand out in crowded soirees and glamorous galas."
  },
  {
    "id": "pink-friday",
    "name": "Pink Friday",
    "tagline": "Playful Gourmet Confection and Sun-Kissed Berries",
    "category": "floral",
    "categoryName": "Floral & Sweet Sophistication",
    "price": 160,
    "rating": 4.88,
    "reviewsCount": 135,
    "image": "assets/bottles_transparent/pink-friday.png",
    "badge": "Sweet Fantasy",
    "concentration": "Eau de Parfum",
    "mood": [
      "uplifting",
      "sensual"
    ],
    "occasion": [
      "daily",
      "date"
    ],
    "notes": {
      "top": "Star Fruit, Italian Mandarin, Boysenberry",
      "heart": "Lotus Flower, Star Jasmine Petals",
      "base": "Caramelized Pear, Vanilla, Musks, Woody Notes"
    },
    "metrics": {
      "longevity": 89,
      "sillage": 87,
      "intensity": 85
    },
    "longevityText": "13+ Hours Longevity",
    "sillageText": "Sweet Enticing Aura",
    "desc": "A deliciously addictive gourmet bouquet radiating sparkling youthful confidence and playful allure."
  },
  {
    "id": "goodness-fresh",
    "name": "Goodness Fresh",
    "tagline": "Dewy Botanical Greenery and Crisp Morning Rain",
    "category": "fresh",
    "categoryName": "Fresh Aquatic & Citrus",
    "price": 155,
    "rating": 4.9,
    "reviewsCount": 118,
    "image": "assets/bottles_transparent/goodness-fresh.png",
    "badge": "Botanical Oasis",
    "concentration": "Eau de Parfum",
    "mood": [
      "fresh",
      "uplifting"
    ],
    "occasion": [
      "daily",
      "morning"
    ],
    "notes": {
      "top": "Crushed Mint, Green Apple, Petitgrain",
      "heart": "Fig Leaves, Lily of the Valley, Bamboo Water",
      "base": "Vetiver, White Cedar, Clean Amber"
    },
    "metrics": {
      "longevity": 86,
      "sillage": 82,
      "intensity": 80
    },
    "longevityText": "11+ Hours Longevity",
    "sillageText": "Crisp Green Renewal",
    "desc": "Breathe in pure renewal. The pristine scent of rain falling over an emerald garden at the break of dawn."
  },
  {
    "id": "jaguar-dubai-oud",
    "name": "Jaguar Dubai Oud",
    "tagline": "Uncaged Wild Feline Power and Smoked Agarwood",
    "category": "oud",
    "categoryName": "Royal Ouds & Woods",
    "price": 185,
    "rating": 4.94,
    "reviewsCount": 163,
    "image": "assets/bottles_transparent/jaguar-dubai-oud.png",
    "badge": "Prestige Reserve",
    "concentration": "Extrait de Parfum",
    "mood": [
      "commanding",
      "regal"
    ],
    "occasion": [
      "evening",
      "gala"
    ],
    "notes": {
      "top": "Black Pepper, Cardamom, Bergamot",
      "heart": "Cypriol, Cedarwood, Incense Smoke",
      "base": "Wild Dubai Oud, Amber, Leather, Tonka"
    },
    "metrics": {
      "longevity": 96,
      "sillage": 92,
      "intensity": 95
    },
    "longevityText": "18+ Hours Longevity",
    "sillageText": "Fierce Regal Presence",
    "desc": "Commanding dominance tempered by exquisite French perfumery. Dark, smoky, and dangerously charismatic."
  }
];
