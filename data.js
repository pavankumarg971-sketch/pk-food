/* ===================================================
   PK Foods — Complete Database, Cart, Profile & Local Auth Logic
   =================================================== */

const RESTAURANTS = [
  {
    id: 1,
    name: "The Spice Room",
    tagline: "Authentic flavours from the heart of India",
    cuisine: "Indian • Biryani • Tandoor",
    rating: 4.8,
    reviews: 1200,
    deliveryTime: "25–35",
    deliveryFee: 40,
    minOrder: 199,
    badge: "⭐ Featured",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 101, name: "Vegetable Samosa", desc: "Crispy golden pastry filled with spiced potatoes, peas, and fresh herbs.", price: 99, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 102, name: "Paneer Tikka", desc: "Marinated cottage cheese cubes grilled in tandoor with bell peppers.", price: 249, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 103, name: "Chicken 65", desc: "Spicy deep-fried chicken bites tossed with curry leaves and chillies.", price: 229, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 104, name: "Chicken Biryani", desc: "Fragrant basmati rice layered with slow-cooked chicken, saffron, and onions.", price: 299, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 105, name: "Butter Chicken", desc: "Tender chicken simmered in a rich, velvety tomato-cream sauce.", price: 349, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 106, name: "Dal Makhani", desc: "Black lentils slow-cooked overnight in butter and cream.", price: 199, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 107, name: "Garlic Naan", desc: "Soft leavened bread baked in tandoor with minced garlic.", price: 69, image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 108, name: "Gulab Jamun", desc: "Deep-fried milk dumplings soaked in warm cardamom syrup.", price: 99, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Noma Kitchen",
    tagline: "European classics, reimagined with local ingredients",
    cuisine: "Continental • Pasta • Steaks",
    rating: 4.6,
    reviews: 187,
    deliveryTime: "30–40",
    deliveryFee: 50,
    minOrder: 299,
    badge: "🆕 New",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 201, name: "Bruschetta", desc: "Toasted sourdough topped with fresh tomatoes, basil, garlic, and olive oil.", price: 199, image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 202, name: "Caesar Salad", desc: "Crisp romaine, shaved parmesan, crunchy croutons, and Caesar dressing.", price: 249, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 203, name: "Margherita Pizza", desc: "Wood-fired thin crust with San Marzano tomato sauce, fresh mozzarella, and basil.", price: 399, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 204, name: "Penne Arrabbiata", desc: "Al dente penne in a fiery tomato sauce with garlic, chilli flakes, and fresh parsley.", price: 349, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 205, name: "Grilled Chicken Steak", desc: "Herb-marinated chicken breast, chargrilled and served with roasted vegetables.", price: 449, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 206, name: "Mushroom Risotto", desc: "Creamy Arborio rice with wild mushrooms, truffle oil, and aged parmesan.", price: 399, image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 207, name: "Tiramisu", desc: "Layers of espresso-soaked ladyfingers and mascarpone cream dusted with cocoa.", price: 249, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 208, name: "Panna Cotta", desc: "Silky vanilla bean custard with a vibrant mixed berry coulis.", price: 199, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Sora Izakaya",
    tagline: "Tokyo street flavours, precision craft",
    cuisine: "Japanese • Sushi • Ramen",
    rating: 4.9,
    reviews: 312,
    deliveryTime: "20–30",
    deliveryFee: 60,
    minOrder: 349,
    badge: "🔥 Trending",
    image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 301, name: "Edamame", desc: "Steamed young soybeans tossed with sea salt. Simple and healthy.", price: 149, image: "https://images.unsplash.com/photo-1564671165093-20688ff1fffa?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 302, name: "Chicken Gyoza", desc: "Pan-fried Japanese dumplings with a juicy chicken filling.", price: 199, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 303, name: "Tempura Prawns", desc: "Crispy, light and airy golden battered fried prawns with sauce.", price: 299, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 304, name: "Salmon Nigiri Platter", desc: "Six pieces of hand-pressed sushi with premium salmon over rice.", price: 549, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 305, name: "Dragon Roll", desc: "Inside-out sushi roll with tempura shrimp, avocado, and special sauce.", price: 499, image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 306, name: "Tonkotsu Ramen", desc: "Rich pork-bone broth with chashu pork, soft egg, bamboo shoots, and fresh noodles.", price: 399, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 307, name: "Matcha Mochi Ice Cream", desc: "Sweet pounded rice dough wrapping premium green tea ice cream.", price: 179, image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 308, name: "Agedashi Tofu", desc: "Deep-fried tofu blocks served in a hot savory dashi broth.", price: 169, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Green Plate Co.",
    tagline: "Wholesome meals that actually taste incredible",
    cuisine: "Healthy • Bowls • Smoothies",
    rating: 4.7,
    reviews: 178,
    deliveryTime: "15–25",
    deliveryFee: 30,
    minOrder: 199,
    badge: "💚 Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 401, name: "Quinoa Power Bowl", desc: "Quinoa, roasted sweet potato, chickpeas, avocado, and tahini dressing.", price: 329, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 402, name: "Super Green Bowl", desc: "Kale, edamame, cucumber, avocado, seeds, and lime-ginger dressing.", price: 279, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 403, name: "Avocado Toast Bowl", desc: "A base of mixed greens topped with avocado toast, poached eggs, and seeds.", price: 289, image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 404, name: "Green Detox Smoothie", desc: "Spinach, celery, green apple, cucumber, and ginger juice.", price: 159, image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 405, name: "Berry Protein Bowl", desc: "Acai blend topped with gluten-free granola, chia, and fresh berries.", price: 249, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 406, name: "Sweet Potato Wedges", desc: "Baked sweet potato wedges tossed in sea salt, rosemary, and olive oil.", price: 149, image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 407, name: "Greek Salad Bowl", desc: "Diced cucumber, cherry tomatoes, olives, feta cheese, and red onions.", price: 269, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 408, name: "Chia Seed Pudding", desc: "Vanilla chia pudding layered with fresh mango puree and toasted coconut.", price: 179, image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "Fuego Cantina",
    tagline: "Bold, fiery Mexican street food",
    cuisine: "Mexican • Tacos • Burritos",
    rating: 4.8,
    reviews: 256,
    deliveryTime: "20–30",
    deliveryFee: 35,
    minOrder: 149,
    badge: "🌶️ Spicy",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 501, name: "Loaded Nachos", desc: "Crispy tortilla chips loaded with cheese sauce, jalapeños, salsa, and guacamole.", price: 249, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 502, name: "Guacamole Platter", desc: "House-made guacamole served with lime and warm corn tortilla chips.", price: 179, image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 503, name: "Chicken Tacos", desc: "Three soft corn tortillas filled with grilled chicken, pico de gallo, and chipotle mayo.", price: 199, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 504, name: "Beef Burrito Supreme", desc: "Flour tortilla stuffed with beef, beans, rice, cheese, and sour cream.", price: 299, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 505, name: "Cheese Quesadilla", desc: "Grilled flour tortilla with melted cheese, served with salsa and sour cream.", price: 219, image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 506, name: "Chicken Enchiladas", desc: "Rolled corn tortillas filled with chicken, covered in green sauce.", price: 289, image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 507, name: "Mexican Street Corn", desc: "Two corn cobs roasted, brushed with cotija mayo and lime.", price: 149, image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 508, name: "Sweet Churros", desc: "Crispy fried dough sticks rolled in cinnamon sugar with chocolate dip.", price: 159, image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 6,
    name: "Bean & Bloom",
    tagline: "Artisan coffee and fresh-baked comforts",
    cuisine: "Café • Coffee • Bakery",
    rating: 4.5,
    reviews: 94,
    deliveryTime: "10–20",
    deliveryFee: 25,
    minOrder: 99,
    badge: "☕ Café",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 601, name: "Cappuccino", desc: "Double shot espresso with steamed milk and a layer of velvety foam.", price: 149, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 602, name: "Iced Latte Smooth", desc: "Cold milk layered over ice with double espresso, lightly sweetened.", price: 169, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 604, name: "Butter Croissant", desc: "Flaky, golden pastry prepared with fresh French butter.", price: 129, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 605, name: "Chocolate Fudge Muffin", desc: "Rich chocolate muffin filled with double chocolate chips and a fudge core.", price: 149, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 606, name: "Blueberry Pancake Stack", desc: "Three fluffy pancakes loaded with blueberries, maple syrup, and whipped butter.", price: 229, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 607, name: "Avocado Smash Toast", desc: "Sourdough toast topped with mashed avocado, cherry tomatoes, and feta crumble.", price: 249, image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 608, name: "Cinnamon Roll", desc: "Freshly baked yeast pastry swirled with brown sugar cinnamon and vanilla glaze.", price: 139, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 609, name: "Eggs Benedict", desc: "Two poached eggs on English muffin with warm ham and hollandaise.", price: 299, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&h=360&fit=crop&auto=format&q=80", veg: false }
        ]
      }
    ]
  },
  {
    id: 7,
    name: "Pizza Palace",
    tagline: "Gourmet wood-fired pizzas",
    cuisine: "Italian • Pizza • Garlic Breads",
    rating: 4.8,
    reviews: 420,
    deliveryTime: "25–35",
    deliveryFee: 45,
    minOrder: 249,
    badge: "🔥 Top Rated",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 701, name: "Double Cheese Pizza", desc: "Rich layers of mozzarella and cheddar cheese over seasoned tomato sauce.", price: 349, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 702, name: "Farmhouse Pizza", desc: "Topped with mushrooms, golden corn, onions, capsicum, and fresh tomatoes.", price: 389, image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 703, name: "Pepperoni Passion", desc: "Generous layers of pork pepperoni and mozzarella cheese.", price: 449, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 704, name: "Stuffed Garlic Bread", desc: "Garlic bread sticks stuffed with sweet corn, jalapeños, and cheese.", price: 189, image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 705, name: "Choco Lava Cake", desc: "Delectable chocolate cake with a warm gooey chocolate center.", price: 129, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 706, name: "Pesto Pasta Salad", desc: "Penne tossed in green pesto, cherry tomatoes, and parmesan.", price: 299, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 707, name: "Chicken Alfredo Pasta", desc: "Creamy white sauce pasta cooked with grilled chicken slices.", price: 349, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 708, name: "Classic Calzone", desc: "Folded pocket pizza filled with seasoned tomatoes, ricotta, and mozzarella.", price: 279, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 8,
    name: "Taco Town",
    tagline: "Authentic Mexican street eats",
    cuisine: "Mexican • Tacos • Burritos",
    rating: 4.7,
    reviews: 290,
    deliveryTime: "20–30",
    deliveryFee: 35,
    minOrder: 149,
    badge: "🌮 Street Eats",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 801, name: "Street Style Tacos", desc: "Three street tacos filled with pulled chicken, raw onion, and chopped cilantro.", price: 189, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 802, name: "Veg Quesadilla Trio", desc: "Three folded corn tortillas stuffed with black beans, sweet peppers, and cheese.", price: 229, image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 803, name: "Chipotle Burrito Bowl", desc: "Chipotle rice base topped with beans, sweet corn, salsa, sour cream, and choice of topping.", price: 279, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 804, name: "Chilli Cheese Fries", desc: "Golden fries smothered in cheese sauce, green chillies, and spice dust.", price: 169, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 805, name: "Crispy Churros", desc: "Crispy fried dough pastries coated in cinnamon sugar, served with chocolate sauce.", price: 149, image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 806, name: "Pulled Pork Burrito", desc: "Slow cooked carnitas pork wrapped with lime rice, refried beans, and cotija cheese.", price: 299, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 807, name: "Jalapeno Poppers", desc: "Crispy fried jalapeños stuffed with cream cheese blend, served with hot ranch dip.", price: 179, image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 808, name: "Enchilada Platter", desc: "Baked enchiladas topped with red chili gravy sauce, served with cotija sweet corn.", price: 269, image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=500&h=360&fit=crop&auto=format&q=80", veg: false }
        ]
      }
    ]
  },
  {
    id: 9,
    name: "The Sweet Treat",
    tagline: "Heavenly desserts and fresh bakery",
    cuisine: "Desserts • Cakes • Ice Cream",
    rating: 4.6,
    reviews: 180,
    deliveryTime: "15–25",
    deliveryFee: 30,
    minOrder: 149,
    badge: "🍰 Baker's Choice",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 901, name: "Chocolate Fudge Cake", desc: "Triple layered rich chocolate cake layered with Belgian dark chocolate fudge icing.", price: 199, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 902, name: "New York Cheesecake", desc: "Classic dense and creamy baked cheesecake base topped with rich strawberry reduction.", price: 229, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 903, name: "Warm Apple Crumble", desc: "Spiced cooked apples topped with butter crumble crisp, served warm with vanilla custard.", price: 189, image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 904, name: "Red Velvet Jar", desc: "Layers of fluffy red velvet sponge cake crumbled with vanilla cream cheese frostings.", price: 149, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 905, name: "Strawberry Sundae", desc: "Strawberry and vanilla bean ice cream scoops loaded with fresh berries and strawberry syrup.", price: 169, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 906, name: "Assorted Macarons", desc: "Box of five delicate French macarons in raspberry, pistachio, vanilla, lemon, and mocha.", price: 299, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 907, name: "Red Velvet Cupcake", desc: "Fluffy red velvet cupcake base topped with a smooth cream cheese swirl.", price: 89, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 908, name: "Vanilla Bean Waffles", desc: "Warm waffles topped with whipped cream, maple syrup, and vanilla ice cream.", price: 219, image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  },
  {
    id: 10,
    name: "Burger House",
    tagline: "Gourmet burgers and hand-cut fries",
    cuisine: "Burgers • Fast Food • Drinks",
    rating: 4.7,
    reviews: 350,
    deliveryTime: "15–25",
    deliveryFee: 30,
    minOrder: 149,
    badge: "🍔 Burger Club",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop&auto=format&q=80",
    coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=500&fit=crop&auto=format&q=80",
    categories: [
      {
        name: "All Items",
        items: [
          { id: 1001, name: "The Classic Cheeseburger", desc: "Grilled beef patty topped with cheddar, lettuce, tomatoes, and house sauce.", price: 229, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 1002, name: "Crispy Paneer Burger", desc: "Spiced crispy paneer slice layered with chipotle mayo and lettuce.", price: 199, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 1003, name: "Smoky BBQ Bacon Burger", desc: "Juicy chicken patty, BBQ sauce, crispy bacon strips, and fried onion rings.", price: 269, image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 1004, name: "Double Trouble Burger", desc: "Two juicy grilled beef patties layered with double Swiss cheese slices.", price: 349, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=360&fit=crop&auto=format&q=80", veg: false },
          { id: 1005, name: "Avocado Vegan Burger", desc: "Plant-based sweet potato patty topped with sliced avocado.", price: 249, image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 1006, name: "Hand-Cut Salty Fries", desc: "Premium hand-cut skin-on potato fries salted to crisp perfection.", price: 119, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 1007, name: "Loaded Cheese Fries", desc: "Hand-cut fries loaded with melted cheese sauce and jalapeño slices.", price: 169, image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500&h=360&fit=crop&auto=format&q=80", veg: true },
          { id: 1008, name: "Chocolate Thick Shake", desc: "Creamy milkshake prepared with real dark chocolate fudge.", price: 149, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&h=360&fit=crop&auto=format&q=80", veg: true }
        ]
      }
    ]
  }
];

/* ---------- URL helpers ---------- */
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function getRestaurant(id) {
  return RESTAURANTS.find(r => r.id === Number(id));
}

function getItem(restaurantId, itemId) {
  const r = getRestaurant(restaurantId);
  if (!r) return null;
  for (const cat of r.categories) {
    const item = cat.items.find(i => i.id === Number(itemId));
    if (item) return { ...item, restaurantName: r.name, restaurantId: r.id };
  }
  return null;
}

/* ---------- LocalStorage Cart Management ---------- */
const Cart = {
  KEY: 'pk_cart_v2',

  get() {
    try {
      const items = JSON.parse(localStorage.getItem(this.KEY)) || [];
      return items.map(item => {
        const fresh = getItem(item.restaurantId, item.itemId);
        if (fresh) {
          item.image = fresh.image;
        }
        return item;
      });
    }
    catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
  },

  add(restaurantId, restaurantName, item, qty = 1) {
    // Auth Guard check: If not logged in, redirect to login page!
    const user = Profile.getUser();
    if (!user) {
      window.location.href = 'login.html';
      return false;
    }
    const items = this.get();
    const existing = items.find(i => i.itemId === item.id);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        itemId: item.id,
        restaurantId,
        restaurantName,
        name: item.name,
        price: item.price,
        image: item.image,
        qty
      });
    }
    this.save(items);
    return true;
  },

  remove(itemId) {
    const items = this.get().filter(i => i.itemId !== itemId);
    this.save(items);
  },

  updateQty(itemId, qty) {
    const items = this.get();
    const item = items.find(i => i.itemId === itemId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save(items);
    }
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.updateBadge();
  },

  getCount() {
    return this.get().reduce((sum, i) => sum + i.qty, 0);
  },

  getSubtotal() {
    return this.get().reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

/* ---------- Profile / Auth logic ---------- */
const Profile = {
  USER_KEY: 'pk_active_user',
  ORDERS_KEY: 'pk_orders_v2',

  getUser() {
    try {
      return JSON.parse(localStorage.getItem(this.USER_KEY)) || null;
    } catch {
      return null;
    }
  },

  setUser(user) {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.updateNavbarAuth();
  },

  logout() {
    localStorage.removeItem(this.USER_KEY);
    this.updateNavbarAuth();
  },

  getOrders() {
    try { return JSON.parse(localStorage.getItem(this.ORDERS_KEY)) || []; }
    catch { return []; }
  },

  addOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order);
    localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders));
  },

  updateNavbarAuth() {
    const user = this.getUser();
    const btnNavs = document.querySelectorAll('.btn-nav');
    btnNavs.forEach(btn => {
      if (user) {
        btn.textContent = user.name;
        btn.href = 'profile.html';
      } else {
        btn.textContent = 'Login';
        btn.href = 'login.html';
      }
    });
  }
};

/* ---------- Real Credentials-based Local Auth Manager ---------- */
const LocalAuth = {
  USERS_KEY: 'pk_registered_users',

  getUsers() {
    try { return JSON.parse(localStorage.getItem(this.USERS_KEY)) || []; }
    catch { return []; }
  },

  register(name, email, password) {
    const users = this.getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'This email is already registered!' };
    }
    users.push({ name, email: email.toLowerCase(), password });
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return { success: true };
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      return { success: true, user };
    }
    return { success: false };
  }
};

/* ---------- Initialize Nav elements and common effects ---------- */
function initCommon() {
  Cart.updateBadge();
  Profile.updateNavbarAuth();

  // Scroll Nav styling
  const nav = document.getElementById('nav');
  if (nav) {
    const scrollHandler = () => nav.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', scrollHandler, { passive: true });
    scrollHandler();
  }

  // Mobile menu events
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const closeBtn = document.querySelector('.close-menu');
  const overlay = document.querySelector('.mobile-menu');
  if (menuBtn && overlay) {
    menuBtn.addEventListener('click', () => overlay.classList.add('open'));
    if (closeBtn) closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
    overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => overlay.classList.remove('open')));
  }

  // Common dynamic transitions for elements
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
  }
}

document.addEventListener('DOMContentLoaded', initCommon);
