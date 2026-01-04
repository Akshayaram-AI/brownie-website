export const MENU_CATEGORIES = {
  classic: {
    name: "Classic Brownies",
    items: [
      { 
        id: "classic-1",
        name: "Classic Fudge Bliss", 
        originalName: "Classic",
        price: 225, 
        img: "/brownie images webp/classic.webp", 
        desc: "The foundation of pure chocolate indulgence.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 225 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 900 }
        ] 
      },
      { 
        id: "classic-2",
        name: "Nutty Euphoria", 
        originalName: "Classic Nuts",
        price: 250, 
        img: "/brownie images webp/classic_nuts.webp", 
        desc: "Rich fudge meets the crunch of premium nuts.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, mixed nuts", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
      { 
        id: "classic-3",
        name: "Choco Chip Heaven", 
        originalName: "Classic Choco Chip",
        price: 250, 
        img: "/brownie images webp/classic_chocochips.webp", 
        desc: "Double the chocolate, triple the joy.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, choco chips", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
      { 
        id: "classic-4",
        name: "Triple Chocolate Dream", 
        originalName: "Triple Chocolate",
        price: 275, 
        img: "/brownie images webp/triplechocolate.webp", 
        desc: "Dark, milk, and white chocolate in perfect harmony.", 
        weight: "250gm", 
        ingredients: "Dark, milk & white chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "classic-5",
        name: "Choco Lava Bliss", 
        originalName: "Choco Lava",
        price: 325, 
        img: "/brownie images webp/classic_chocolava.webp", 
        desc: "Molten chocolate erupting with every bite.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, molten chocolate", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 650 }, 
          { label: "1kg", price: 1300 }
        ] 
      },
    ]
  },
  eggless: {
    name: "Eggless Brownies",
    items: [
      { 
        id: "eggless-1",
        name: "Eggless Fudge Classic", 
        originalName: "Eggless Brownie",
        price: 250, 
        img: "/brownie images webp/eggless.webp", 
        desc: "Pure indulgence, no eggs needed.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
      { 
        id: "eggless-2",
        name: "Eggless Nutty Delight", 
        originalName: "Eggless Nuts",
        price: 275, 
        img: "/brownie images webp/eggless_nuts.webp", 
        desc: "Crunchy nuts in a soft, eggless embrace.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "eggless-3",
        name: "Eggless Choco Chip", 
        originalName: "Eggless Choco Chips",
        price: 275, 
        img: "/brownie images webp/eggless_chocochips.webp", 
        desc: "Chocolate chips in every eggless bite.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt, choco chips", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "eggless-4",
        name: "Eggless Triple Choco", 
        originalName: "Eggless Triple Chocolate",
        price: 300, 
        img: "/brownie images webp/eggless_triplechocolate.webp",
        desc: "Three chocolates, one eggless masterpiece.", 
        weight: "250gm", 
        ingredients: "Dark, milk & white chocolate, flour, butter, sugar, yogurt", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "eggless-5",
        name: "Eggless Lava Explosion", 
        originalName: "Eggless Choco Lava",
        price: 350, 
        img: "/brownie images webp/eggless_chocolava.webp", 
        desc: "Molten magic without the eggs.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt, molten chocolate", 
        weights: [
          { label: "250gm", price: 350 }, 
          { label: "500gm", price: 700 }, 
          { label: "1kg", price: 1400 }
        ] 
      },
    ]
  },
  healthy: {
    name: "Healthy Options",
    items: [
      { 
        id: "healthy-1",
        name: "Kambu Essence", 
        originalName: "Kambu",
        price: 250, 
        img: "/brownie images webp/kambu.webp", 
        desc: "Ancient grains meet modern indulgence.", 
        weight: "250gm", 
        ingredients: "Kambu flour, dark chocolate, butter, sugar", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
      { 
        id: "healthy-2",
        name: "Kambu Nutty Crunch", 
        originalName: "Kambu Nuts",
        price: 275, 
        img: "/brownie images webp/kambu_nuts.webp",
        featured: true, 
        desc: "Wholesome kambu with premium nuts.", 
        weight: "250gm", 
        ingredients: "Kambu flour, dark chocolate, butter, sugar, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "healthy-3",
        name: "Kambu Choco Fusion", 
        originalName: "Kambu Choco Chips",
        price: 275, 
        img: "/brownie images webp/kambu_chocochips.webp", 
        desc: "Healthy flour, heavenly chocolate.", 
        weight: "250gm", 
        ingredients: "Kambu flour, dark chocolate, butter, sugar, choco chips", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "healthy-4",
        name: "Ragi Rich", 
        originalName: "Ragi Brownie",
        price: 250, 
        img: "/brownie images webp/ragi.webp", 
        desc: "Ragi's goodness in every bite.", 
        weight: "250gm", 
        ingredients: "Ragi flour, dark chocolate, butter, sugar", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
      { 
        id: "healthy-5",
        name: "Ragi Nutty Wonder", 
        originalName: "Ragi Nuts",
        price: 275, 
        img: "/brownie images webp/ragi_nuts.webp", 
        desc: "Superfood meets super taste.", 
        weight: "250gm", 
        ingredients: "Ragi flour, dark chocolate, butter, sugar, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "healthy-6",
        name: "Ragi Choco Delight", 
        originalName: "Ragi Choco Chips",
        price: 275, 
        img: "/brownie images webp/ragi_chocochips.webp",
        featured: true, 
        desc: "Nutrient-rich ragi with chocolate chips.", 
        weight: "250gm", 
        ingredients: "Ragi flour, dark chocolate, butter, sugar, choco chips", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "healthy-7",
        name: "Sugar-Free Bliss", 
        originalName: "Sugar Free",
        price: 325, 
        img: "/brownie images webp/sugar_free.webp",
        featured: true, 
        desc: "Guilt-free indulgence, pure satisfaction.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar substitute", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 650 }, 
          { label: "1kg", price: 1300 }
        ] 
      },
    ]
  },
  blondie: {
    name: "Blondie Brownies",
    items: [
      { 
        id: "blondie-1",
        name: "Blondie Belle", 
        originalName: "Blondie",
        price: 250, 
        img: "/brownie images webp/blondie.webp", 
        desc: "White chocolate wonder in brownie form.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
      { 
        id: "blondie-2",
        name: "Blondie Choco Chips", 
        originalName: "Blondie Choco Chips",
        price: 275, 
        img: "/brownie images webp/blondie_chocochips.webp", 
        desc: "White chocolate base with dark chocolate chips.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, choco chips", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "blondie-3",
        name: "Blondie Nutty", 
        originalName: "Blondie Nuts",
        price: 275, 
        img: "/brownie images webp/blondie_nuts.webp", 
        desc: "Crunchy nuts in a blonde delight.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "blondie-4",
        name: "Blondie Triple Treat", 
        originalName: "Blondie Triple Chocolate",
        price: 300, 
        img: "/brownie images webp/blondie_triplechocolate.webp", 
        desc: "Three chocolates in a blonde masterpiece.", 
        weight: "250gm", 
        ingredients: "White, milk & dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "blondie-5",
        name: "Blondie Choco Lava", 
        originalName: "Blondie Choco Lava",
        price: 325, 
        img: "/brownie images webp/blondie_chocolava.webp",
        featured: true, 
        desc: "Molten chocolate in a white chocolate base.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, molten chocolate", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 650 }, 
          { label: "1kg", price: 1300 }
        ] 
      },
      { 
        id: "blondie-6",
        name: "Blondie Butterscotch", 
        originalName: "Blondie Butterscotch",
        price: 300, 
        img: "/brownie images webp/blondie_butterscotch.webp", 
        desc: "Rich butterscotch swirls in white chocolate bliss.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, butterscotch", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "blondie-7",
        name: "Blondie Nutella", 
        originalName: "Blondie Nutella",
        price: 300, 
        img: "/brownie images webp/blondie_nutella.webp", 
        desc: "Hazelnut heaven meets white chocolate.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, nutella", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "blondie-8",
        name: "Blondie Caramel", 
        originalName: "Blondie Caramel",
        price: 300, 
        img: "/brownie images webp/blondie_caramel.webp", 
        desc: "Sweet caramel swirls in blonde bliss.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, caramel", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "blondie-9",
        name: "Blondie Bischoff", 
        originalName: "Blondie Bischoff",
        price: 300, 
        img: "/brownie images webp/blondie_bischoff.webp", 
        desc: "Lotus Bischoff cookies meet blonde brownies.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, bischoff", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
    ]
  },
  fusion: {
    name: "Fusion Brownies",
    items: [
      { 
        id: "fusion-1",
        name: "Rosemilk Romance", 
        originalName: "Rosemilk",
        price: 275, 
        img: "/brownie images webp/rosemilk.webp", 
        desc: "Floral elegance meets chocolate decadence.", 
        weight: "250gm", 
        ingredients: "Rosemilk essence, flour, butter, sugar, white chocolate", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "fusion-2",
        name: "Nutella Nirvana", 
        originalName: "Nutella Brownie",
        price: 275, 
        img: "/brownie images webp/nutelella.webp",
        featured: true, 
        desc: "Hazelnut heaven in every bite.", 
        weight: "250gm", 
        ingredients: "Nutella, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "fusion-3",
        name: "Coffee Awakening", 
        originalName: "Coffee Brownie",
        price: 275, 
        img: "/brownie images webp/coffee.webp", 
        desc: "Espresso-infused chocolate euphoria.", 
        weight: "250gm", 
        ingredients: "Coffee, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 550 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
      { 
        id: "fusion-4",
        name: "Brookie Fusion", 
        originalName: "Brookies",
        price: 300, 
        img: "/brownie images webp/brookies.webp",
        desc: "Where brownies meet cookies in bliss.", 
        weight: "250gm", 
        ingredients: "Brownie batter, cookie dough, chocolate chips", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "fusion-5",
        name: "Muttai Mittai Magic", 
        originalName: "Muttai Mittai",
        price: 300, 
        img: "/brownie images webp/muttai_mittai.webp", 
        desc: "Traditional sweet meets modern brownie.", 
        weight: "250gm", 
        ingredients: "Muttai mittai, dark chocolate, flour, butter, sugar", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "fusion-6",
        name: "Bischoff Bliss", 
        originalName: "Bischoff",
        price: 300, 
        img: "/brownie images webp/bischoff.webp", 
        desc: "Lotus Bischoff cookies in rich chocolate brownie.", 
        weight: "250gm", 
        ingredients: "Bischoff cookies, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "fusion-7",
        name: "Kunafa Delight", 
        originalName: "Kunafa",
        price: 325, 
        img: "/brownie images webp/kunafa.webp",
        featured: true, 
        desc: "Middle Eastern pastry meets chocolate brownie.", 
        weight: "250gm", 
        ingredients: "Kunafa, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 650 }, 
          { label: "1kg", price: 1300 }
        ] 
      },
      { 
        id: "fusion-8",
        name: "Butterscotch Dream", 
        originalName: "Butterscotch",
        price: 300, 
        img: "/brownie images webp/butterscotch.webp", 
        desc: "Rich butterscotch flavor in a fudgy brownie.", 
        weight: "250gm", 
        ingredients: "Butterscotch, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "fusion-9",
        name: "Caramel Swirl", 
        originalName: "Caramel",
        price: 300, 
        img: "/brownie images webp/caramel.webp", 
        desc: "Decadent caramel swirls in chocolate brownie.", 
        weight: "250gm", 
        ingredients: "Caramel, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1200 }
        ] 
      },
      { 
        id: "fusion-10",
        name: "Cream Cheese Bliss", 
        originalName: "Cream Cheese",
        price: 325, 
        img: "/brownie images webp/cream_cheese.webp", 
        desc: "Tangy cream cheese meets rich chocolate brownie.", 
        weight: "250gm", 
        ingredients: "Cream cheese, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 650 }, 
          { label: "1kg", price: 1300 }
        ] 
      },
    ]
  },
  cookies: {
    name: "Cookies",
    items: [
      { 
        id: "cookie-1",
        name: "Chocolate Cookies", 
        originalName: "Chocolate Cookies",
        price: 200, 
        img: "/brownie images webp/chocolate_cookies.webp", 
        desc: "Rich, chewy chocolate cookies packed with cocoa goodness.", 
        weight: "200gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, cocoa", 
        weights: [
          { label: "200gm", price: 200 }, 
          { label: "400gm", price: 400 }, 
          { label: "800gm", price: 800 }
        ] 
      },
      { 
        id: "cookie-2",
        name: "Vanilla Cookies", 
        originalName: "Vanilla Cookies",
        price: 180, 
        img: "/brownie images webp/vanilla_cookies.webp", 
        desc: "Classic vanilla cookies with a buttery, melt-in-mouth texture.", 
        weight: "200gm", 
        ingredients: "Flour, butter, sugar, eggs, vanilla extract", 
        weights: [
          { label: "200gm", price: 180 }, 
          { label: "400gm", price: 360 }, 
          { label: "800gm", price: 720 }
        ] 
      },
      { 
        id: "cookie-3",
        name: "Choco Chip Cookies", 
        originalName: "Choco Chips Cookies",
        price: 220, 
        img: "/brownie images webp/chocochips_cookies.webp", 
        desc: "Loaded with chocolate chips in every bite.", 
        weight: "200gm", 
        ingredients: "Flour, butter, sugar, eggs, chocolate chips", 
        weights: [
          { label: "200gm", price: 220 }, 
          { label: "400gm", price: 440 }, 
          { label: "800gm", price: 880 }
        ] 
      },
      { 
        id: "cookie-4",
        name: "Pineapple Cookies", 
        originalName: "Pineapple Cookies",
        price: 200, 
        img: "/brownie images webp/pineapple_cookies.webp", 
        desc: "Tropical pineapple flavor in a crispy cookie.", 
        weight: "200gm", 
        ingredients: "Flour, butter, sugar, eggs, pineapple essence", 
        weights: [
          { label: "200gm", price: 200 }, 
          { label: "400gm", price: 400 }, 
          { label: "800gm", price: 800 }
        ] 
      },
    ]
  },
  cupcakes: {
    name: "Cupcakes",
    items: [
      { 
        id: "cupcake-1",
        name: "Chocolate Cupcake", 
        originalName: "Chocolate Cupcake",
        price: 250, 
        img: "/brownie images webp/chocolate_cupcake.webp", 
        desc: "Rich chocolate cupcake with smooth frosting.", 
        weight: "4 pcs", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, frosting", 
        weights: [
          { label: "4 pcs", price: 250 }, 
          { label: "8 pcs", price: 500 }, 
          { label: "12 pcs", price: 750 }
        ] 
      },
      { 
        id: "cupcake-2",
        name: "Vanilla Cupcake", 
        originalName: "Vanilla Cupcake",
        price: 230, 
        img: "/brownie images webp/vanilla_cupcake.webp", 
        desc: "Classic vanilla cupcake with creamy vanilla frosting.", 
        weight: "4 pcs", 
        ingredients: "Flour, butter, sugar, eggs, vanilla extract, frosting", 
        weights: [
          { label: "4 pcs", price: 230 }, 
          { label: "8 pcs", price: 460 }, 
          { label: "12 pcs", price: 690 }
        ] 
      },
      { 
        id: "cupcake-3",
        name: "Red Velvet Cupcake", 
        originalName: "Red Velvet Cupcake",
        price: 275, 
        img: "/brownie images webp/red_velvet_cupcake.webp", 
        desc: "Velvety red cupcake with cream cheese frosting.", 
        weight: "4 pcs", 
        ingredients: "Flour, butter, sugar, eggs, cocoa, cream cheese frosting", 
        weights: [
          { label: "4 pcs", price: 275 }, 
          { label: "8 pcs", price: 550 }, 
          { label: "12 pcs", price: 825 }
        ] 
      },
      { 
        id: "cupcake-4",
        name: "Pineapple Cupcake", 
        originalName: "Pineapple Cupcake",
        price: 250, 
        img: "/brownie images webp/pineapple_cupcake.webp", 
        desc: "Tropical pineapple cupcake with light frosting.", 
        weight: "4 pcs", 
        ingredients: "Flour, butter, sugar, eggs, pineapple, frosting", 
        weights: [
          { label: "4 pcs", price: 250 }, 
          { label: "8 pcs", price: 500 }, 
          { label: "12 pcs", price: 750 }
        ] 
      },
    ]
  },
  chocolates: {
    name: "Chocolate Bars & Cakes",
    items: [
      { 
        id: "choco-1",
        name: "Chocolate Brownie Bar", 
        originalName: "Chocolate Brownie Bar",
        price: 350, 
        img: "/brownie images webp/chocolate_brownie_bar.webp", 
        desc: "Premium chocolate brownie bar with rich chocolate coating.", 
        weight: "1 piece", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, chocolate coating", 
        weights: [
          { label: "1 piece", price: 350 }, 
          { label: "2 pieces", price: 700 }, 
          { label: "3 pieces", price: 1050 }
        ] 
      },
      { 
        id: "choco-2",
        name: "White Chocolate Brownie Bar", 
        originalName: "White Chocolate Brownie Bar",
        price: 350, 
        img: "/brownie images webp/whitechocolate_brownie_bar.webp", 
        desc: "White chocolate brownie bar with creamy white chocolate coating.", 
        weight: "1 piece", 
        ingredients: "White chocolate, flour, butter, sugar, eggs, white chocolate coating", 
        weights: [
          { label: "1 piece", price: 350 }, 
          { label: "2 pieces", price: 700 }, 
          { label: "3 pieces", price: 1050 }
        ] 
      },
      { 
        id: "choco-3",
        name: "Dream Cake", 
        originalName: "Dream Cake",
        price: 400, 
        img: "/brownie images webp/dream_cake.webp", 
        desc: "Layered chocolate cake with dreamy cream filling.", 
        weight: "1 piece", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, cream filling", 
        weights: [
          { label: "1 piece", price: 400 }, 
          { label: "2 pieces", price: 800 }
        ] 
      },
      { 
        id: "choco-4",
        name: "Tree Dream Cake", 
        originalName: "Tree Dream Cake",
        price: 450, 
        img: "/brownie images webp/tree_dreamcake.webp", 
        desc: "Spectacular multi-layered chocolate cake perfect for celebrations.", 
        weight: "1 piece", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, multiple cream layers", 
        weights: [
          { label: "1 piece", price: 450 }, 
          { label: "2 pieces", price: 900 }
        ] 
      },
      { 
        id: "choco-5",
        name: "Kunafa Chocolates", 
        originalName: "Kunafa Chocolates",
        price: 300, 
        img: "/brownie images webp/kunafa_chocolates.webp", 
        desc: "Exotic kunafa wrapped in premium chocolate.", 
        weight: "250gm", 
        ingredients: "Kunafa, dark chocolate, butter, sugar", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 600 }
        ] 
      },
    ]
  },
  special: {
    name: "Special Occasions",
    items: [
      { 
        id: "special-slab",
        name: "Celebration Slab", 
        originalName: "Custom Slab",
        type: "slab",
        price: "Custom", 
        img: "/brownie images webp/celebration_1.webp",
        hoverImg: "/brownie images webp/celebration_2.webp",
        desc: "Perfect for birthdays, anniversaries, and special celebrations. Customizable to your preferences.", 
        weight: "Custom", 
        ingredients: "Customizable based on your selection", 
        note: "Price varies based on customization. We'll contact you for pricing."
      },
      { 
        id: "special-single",
        name: "Single Piece", 
        originalName: "Single Piece",
        type: "single",
        price: "Custom", 
        img: "/brownie images webp/box.webp",
        hoverImg: "/brownie images webp/multibox.webp",
        desc: "Choose your favorite brownie flavor in a perfectly portioned single piece.", 
        weight: "Custom", 
        ingredients: "Based on selected brownie type",
        note: "Price varies based on brownie type and quantity. We'll contact you for pricing."
      },
      { 
        id: "special-combo",
        name: "Combos", 
        originalName: "Combos",
        type: "combo",
        price: "Custom", 
        img: "/brownie images webp/3in1.webp",
        hoverImg: "/brownie images webp/2in1.webp",
        desc: "Mix and match your favorite brownie flavors! Choose 2, 3, 4, or more flavors in custom weights. Perfect for variety lovers and sharing!", 
        weight: "Custom", 
        ingredients: "Based on your selected brownie flavors",
        note: "Build your perfect combo by selecting flavors and quantities. We'll provide pricing based on your selections."
      },
    ]
  }
};

export const REVIEWS = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    text: "The Choco Lava Bliss is absolutely divine! The molten center is perfection.",
    date: "Dec 2024"
  },
  {
    id: 2,
    name: "Rahul Menon",
    rating: 5,
    text: "Best brownies in town! The texture is incredibly fudgy and rich.",
    date: "Dec 2024"
  },
  {
    id: 3,
    name: "Anjali Reddy",
    rating: 5,
    text: "Eggless options are amazing! Can't believe there's no eggs in this.",
    date: "Nov 2024"
  },
  {
    id: 4,
    name: "Karthik Kumar",
    rating: 5,
    text: "The Nutty Euphoria is my go-to. Perfect balance of crunch and fudge.",
    date: "Nov 2024"
  },
  {
    id: 5,
    name: "Divya Krishnan",
    rating: 5,
    text: "Ordered for my anniversary. The presentation was stunning!",
    date: "Oct 2024"
  },
  {
    id: 6,
    name: "Arjun Patel",
    rating: 5,
    text: "Sugar-free brownies that actually taste incredible. Game changer!",
    date: "Oct 2024"
  },
  {
    id: 7,
    name: "Sneha Iyer",
    rating: 5,
    text: "The Rosemilk Romance is unique and delicious. Love the creativity!",
    date: "Sep 2024"
  },
  {
    id: 8,
    name: "Vikram Nair",
    rating: 5,
    text: "Triple Chocolate Dream lives up to its name. Pure chocolate heaven.",
    date: "Sep 2024"
  },
  {
    id: 9,
    name: "Lakshmi Sundaram",
    rating: 5,
    text: "Perfect for gifting! Everyone loved the Birthday Celebration Slab.",
    date: "Aug 2024"
  },
  {
    id: 10,
    name: "Aditya Rao",
    rating: 5,
    text: "Coffee Awakening is the perfect pick-me-up. Rich and bold!",
    date: "Aug 2024"
  },
  {
    id: 11,
    name: "Meera Pillai",
    rating: 5,
    text: "The kambu brownies are healthy AND delicious. Best of both worlds!",
    date: "Jul 2024"
  },
  {
    id: 12,
    name: "Rohan Das",
    rating: 5,
    text: "Nutella Nirvana is addictive! Can't stop ordering this flavor.",
    date: "Jul 2024"
  }
];

