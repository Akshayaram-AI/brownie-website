export const MENU_CATEGORIES = {
  classic: {
    name: "Classic Brownies",
    items: [
      { 
        id: "classic-1",
        name: "Classic", 
        price: 225, 
        img: "/images/Classic.jpg", 
        desc: "The foundation of pure chocolate indulgence.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 225 }, 
          { label: "500gm", price: 400 }, 
          { label: "1kg", price: 750 }
        ] 
      },
      { 
        id: "classic-2",
        name: "Classic Nuts", 
        price: 250, 
        img: "/images/Classic nuts.jpg", 
        desc: "Rich fudge meets the crunch of premium nuts.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, mixed nuts", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 800 }
        ] 
      },
      { 
        id: "classic-3",
        name: "Classic Choco Chip", 
        price: 250, 
        img: "/images/Classic choco chip.jpg", 
        desc: "Double the chocolate, triple the joy.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, choco chips", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 800 }
        ] 
      },
      { 
        id: "classic-4",
        name: "Triple Chocolate", 
        price: 275, 
        img: "/images/Triple choco late.jpg", 
        desc: "Dark, milk, and white chocolate in perfect harmony.", 
        weight: "250gm", 
        ingredients: "Dark, milk & white chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "classic-5",
        name: "Choco Lava", 
        price: 325, 
        img: "/images/choco lava.jpg", 
        desc: "Molten chocolate erupting with every bite.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, eggs, molten chocolate", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 575 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
    ]
  },
  eggless: {
    name: "Eggless Brownies",
    items: [
      { 
        id: "eggless-1",
        name: "Eggless Brownie", 
        price: 250, 
        img: "/images/eggless.jpg", 
        desc: "Pure indulgence, no eggs needed.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 800 }
        ] 
      },
      { 
        id: "eggless-2",
        name: "Eggless Nuts", 
        price: 275, 
        img: "/images/eggless nuts.jpg", 
        desc: "Crunchy nuts in a soft, eggless embrace.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "eggless-3",
        name: "Eggless Triple Chocolate", 
        price: 300, 
        img: "/images/eggless triple chocolate.jpg", 
        desc: "Three chocolates, one eggless masterpiece.", 
        weight: "250gm", 
        ingredients: "Dark, milk & white chocolate, flour, butter, sugar, yogurt", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 900 }
        ] 
      },
      { 
        id: "eggless-4",
        name: "Eggless Choco Lava", 
        price: 350, 
        img: "/images/eggless choco lava.jpg", 
        desc: "Molten magic without the eggs.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar, yogurt, molten chocolate", 
        weights: [
          { label: "250gm", price: 350 }, 
          { label: "500gm", price: 600 }, 
          { label: "1kg", price: 1100 }
        ] 
      },
    ]
  },
  healthy: {
    name: "Healthy Options",
    items: [
      { 
        id: "healthy-1",
        name: "Kambu", 
        price: 250, 
        img: "/images/kambu.jpg", 
        desc: "Ancient grains meet modern indulgence.", 
        weight: "250gm", 
        ingredients: "Kambu flour, dark chocolate, butter, sugar", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 800 }
        ] 
      },
      { 
        id: "healthy-2",
        name: "Kambu Nuts", 
        price: 275, 
        img: "/images/kambu nuts.jpg", 
        desc: "Wholesome kambu with premium nuts.", 
        weight: "250gm", 
        ingredients: "Kambu flour, dark chocolate, butter, sugar, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "healthy-3",
        name: "Kambu Choco Chips", 
        price: 275, 
        img: "/images/Kambu choco chips.jpg", 
        desc: "Healthy flour, heavenly chocolate.", 
        weight: "250gm", 
        ingredients: "Kambu flour, dark chocolate, butter, sugar, choco chips", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "healthy-4",
        name: "Ragi Brownie", 
        price: 250, 
        img: "/images/Ragi brownie.jpg", 
        desc: "Ragi's goodness in every bite.", 
        weight: "250gm", 
        ingredients: "Ragi flour, dark chocolate, butter, sugar", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 800 }
        ] 
      },
      { 
        id: "healthy-5",
        name: "Ragi Nuts", 
        price: 275, 
        img: "/images/ragi nuts.jpg", 
        desc: "Superfood meets super taste.", 
        weight: "250gm", 
        ingredients: "Ragi flour, dark chocolate, butter, sugar, mixed nuts", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "healthy-6",
        name: "Ragi Choco Chips", 
        price: 275, 
        img: "/images/ragi choco chips.jpg", 
        desc: "Nutrient-rich ragi with chocolate chips.", 
        weight: "250gm", 
        ingredients: "Ragi flour, dark chocolate, butter, sugar, choco chips", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "healthy-7",
        name: "Sugar Free", 
        price: 325, 
        img: "/images/sugar free.jpg", 
        desc: "Guilt-free indulgence, pure satisfaction.", 
        weight: "250gm", 
        ingredients: "Dark chocolate, flour, butter, sugar substitute", 
        weights: [
          { label: "250gm", price: 325 }, 
          { label: "500gm", price: 575 }, 
          { label: "1kg", price: 1000 }
        ] 
      },
    ]
  },
  specialty: {
    name: "Specialty Brownies",
    items: [
      { 
        id: "specialty-1",
        name: "Blondie", 
        price: 250, 
        img: "/images/blondie.jpg", 
        desc: "White chocolate wonder in brownie form.", 
        weight: "250gm", 
        ingredients: "White chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 250 }, 
          { label: "500gm", price: 450 }, 
          { label: "1kg", price: 800 }
        ] 
      },
      { 
        id: "specialty-2",
        name: "Blondie Triple Chocolate", 
        price: 300, 
        img: "/images/blondie triple chocolate.jpg", 
        desc: "Three chocolates in a blonde masterpiece.", 
        weight: "250gm", 
        ingredients: "White, milk & dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 900 }
        ] 
      },
      { 
        id: "specialty-3",
        name: "Rosemilk", 
        price: 275, 
        img: "/images/rosemilk.jpg", 
        desc: "Floral elegance meets chocolate decadence.", 
        weight: "250gm", 
        ingredients: "Rosemilk essence, flour, butter, sugar, white chocolate", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "specialty-4",
        name: "Nutella Brownie", 
        price: 275, 
        img: "/images/nutella.jpg", 
        desc: "Hazelnut heaven in every bite.", 
        weight: "250gm", 
        ingredients: "Nutella, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "specialty-5",
        name: "Coffee Brownie", 
        price: 275, 
        img: "/images/Coffee brownie.jpg", 
        desc: "Espresso-infused chocolate euphoria.", 
        weight: "250gm", 
        ingredients: "Coffee, dark chocolate, flour, butter, sugar, eggs", 
        weights: [
          { label: "250gm", price: 275 }, 
          { label: "500gm", price: 475 }, 
          { label: "1kg", price: 850 }
        ] 
      },
      { 
        id: "specialty-6",
        name: "Brookies", 
        price: 300, 
        img: "/images/Gem_brookies.png", 
        desc: "Where brownies meet cookies in bliss.", 
        weight: "250gm", 
        ingredients: "Brownie batter, cookie dough, chocolate chips", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 900 }
        ] 
      },
      { 
        id: "specialty-7",
        name: "Muttai Mittai", 
        price: 300, 
        img: "/images/muttai mettai.jpg", 
        desc: "Traditional sweet meets modern brownie.", 
        weight: "250gm", 
        ingredients: "Muttai mittai, dark chocolate, flour, butter, sugar", 
        weights: [
          { label: "250gm", price: 300 }, 
          { label: "500gm", price: 500 }, 
          { label: "1kg", price: 900 }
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
        type: "slab",
        price: "Custom", 
        img: "/images/birthday slabs.jpg",
        hoverImg: "/images/annevessary slab.jpg",
        desc: "Perfect for birthdays, anniversaries, and special celebrations. Customizable to your preferences.", 
        weight: "Custom", 
        ingredients: "Customizable based on your selection", 
        note: "Price varies based on customization. We'll contact you for pricing."
      },
      { 
        id: "special-single",
        name: "Single Piece", 
        type: "single",
        price: "Custom", 
        img: "/images/single piece open.jpg",
        hoverImg: "/images/single pieace closed.jpg",
        desc: "Choose your favorite brownie flavor in a perfectly portioned single piece.", 
        weight: "Custom", 
        ingredients: "Based on selected brownie type",
        note: "Price varies based on brownie type and quantity. We'll contact you for pricing."
      },
    ]
  }
};

export const REVIEWS = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    text: "The Choco Lava is absolutely divine! The molten center is perfection.",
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
    text: "The Classic Nuts is my go-to. Perfect balance of crunch and fudge.",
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
    text: "The Rosemilk is unique and delicious. Love the creativity!",
    date: "Sep 2024"
  },
  {
    id: 8,
    name: "Vikram Nair",
    rating: 5,
    text: "Triple Chocolate lives up to its name. Pure chocolate heaven.",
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
    text: "Coffee Brownie is the perfect pick-me-up. Rich and bold!",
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
    text: "Nutella Brownie is addictive! Can't stop ordering this flavor.",
    date: "Jul 2024"
  }
];
