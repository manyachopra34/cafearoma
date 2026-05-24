const MENU_ITEMS = [
  // COFFEE
  { id: 1, name: 'Classic Espresso', cat: 'coffee', price: 120, img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80', desc: 'A rich, bold shot of our signature single-origin espresso with a velvety crema. Pure, unadulterated coffee bliss.', ingredients: 'Single-origin Arabica beans, filtered water', bestseller: true },
  { id: 2, name: 'Café Latte', cat: 'coffee', price: 160, img: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&q=80', desc: 'A smooth, creamy espresso drink with silky steamed whole milk and a delicate layer of microfoam. Comforting and familiar.', ingredients: 'Espresso, steamed whole milk, microfoam', bestseller: true },
  { id: 3, name: 'Cappuccino', cat: 'coffee', price: 150, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80', desc: 'Equal parts espresso, steamed milk, and thick foam. A timeless Italian classic with a bold coffee-forward flavour.', ingredients: 'Espresso, steamed milk, dense milk foam', bestseller: false },
  { id: 4, name: 'Cold Brew', cat: 'coffee', price: 180, img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80', desc: 'Steeped for 18 hours in cold water, our cold brew is smooth, naturally sweet, and incredibly refreshing.', ingredients: 'Coarsely ground Arabica, cold filtered water, optional splash of cream', bestseller: true },
  { id: 5, name: 'Caramel Macchiato', cat: 'coffee', price: 195, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Anl5ZpgHdvfm35ZRf_FAz7-7NG7uZyUHrA&s', desc: 'Vanilla-infused milk topped with espresso and a drizzle of house-made caramel sauce. Indulgent and layered.', ingredients: 'Espresso, vanilla syrup, steamed milk, caramel drizzle', bestseller: false },
  { id: 6, name: 'Flat White', cat: 'coffee', price: 155, img: 'https://www.foodandwine.com/thmb/xQZv2CX6FO5331PYK7uGPF1we9Q=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Partners-Flat-White-FT-BLOG0523-b11f6273c2d84462954c2163d6a1076d.jpg', desc: 'A Australasian favourite — double ristretto over a small amount of velvety microfoam. Intense, smooth, and clean.', ingredients: 'Double ristretto, steamed whole milk, thin microfoam', bestseller: false },

  // TEA
  { id: 7, name: 'Masala Chai', cat: 'tea', price: 90, img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80', desc: 'Warmly spiced black tea brewed with cardamom, ginger, cinnamon, and cloves. Simmered with milk for a cozy cup.', ingredients: 'Assam black tea, cardamom, ginger, cinnamon, cloves, milk, jaggery', bestseller: true },
  { id: 8, name: 'Matcha Latte', cat: 'tea', price: 175, img: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80', desc: 'Ceremonial-grade Japanese matcha whisked smooth and paired with creamy steamed oat milk. Earthy and elegant.', ingredients: 'Ceremonial matcha, oat milk, honey', bestseller: true },
  { id: 9, name: 'Earl Grey Latte', cat: 'tea', price: 145, img: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400&q=80', desc: 'A luxuriously fragrant London Fog — bergamot-forward Earl Grey with steamed milk and a touch of vanilla.', ingredients: 'Earl Grey tea, steamed milk, vanilla syrup', bestseller: false },
  { id: 10, name: 'Hibiscus Iced Tea', cat: 'tea', price: 110, img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80', desc: 'Dried hibiscus flowers cold-brewed for a tart, jewel-red refresher. Lightly sweetened with rose syrup.', ingredients: 'Dried hibiscus, rose syrup, lemon, sparkling water', bestseller: false },
  { id: 11, name: 'Chamomile Honey', cat: 'tea', price: 105, img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80', desc: 'Soothing chamomile blossoms steeped and sweetened with raw forest honey. The perfect wind-down drink.', ingredients: 'Chamomile flowers, raw honey, dried lavender (optional)', bestseller: false },
  { id: 12, name: 'Jasmine Green Tea', cat: 'tea', price: 115, img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80', desc: 'Delicate hand-rolled green tea scented with fresh jasmine blossoms. Light, floral, and calming.', ingredients: 'Jasmine green tea pearls, hot spring water', bestseller: false },

  // SMOOTHIES
  { id: 13, name: 'Mango Tango', cat: 'smoothies', price: 195, img: 'https://salu-salo.com/wp-content/uploads/2013/05/Tangy-Mango-Smoothie.jpg', desc: 'Alphonso mango purée blended with banana and coconut milk into a thick, tropical delight.', ingredients: 'Alphonso mango, banana, coconut milk, lime', bestseller: true },
  { id: 14, name: 'Berry Blast', cat: 'smoothies', price: 210, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo20pQqJF6vQWjuUoF64D_ZpfaQF9MfKDHYg&s', desc: 'A trio of strawberries, blueberries, and raspberries blended with Greek yogurt and a drizzle of honey.', ingredients: 'Strawberry, blueberry, raspberry, Greek yogurt, honey', bestseller: false },
  { id: 15, name: 'Green Goddess', cat: 'smoothies', price: 220, img: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&q=80', desc: 'Spinach, cucumber, apple, and ginger blended with cold-pressed pineapple juice. Clean energy in a glass.', ingredients: 'Baby spinach, cucumber, green apple, ginger, pineapple juice', bestseller: false },
  { id: 16, name: 'Peanut Butter Banana', cat: 'smoothies', price: 205, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG-Vm7Wy80p1Dba9I1WniiIHR07wsbLOUZ3A&s', desc: 'Frozen banana blended with natural peanut butter, oat milk, and a splash of cold brew. A protein powerhouse.', ingredients: 'Banana, peanut butter, oat milk, cold brew, cacao powder', bestseller: false },
  { id: 17, name: 'Watermelon Mint', cat: 'smoothies', price: 185, img: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=400&q=80', desc: 'Fresh watermelon blended with spearmint and a squeeze of lime. Hydrating, sweet, and impossibly refreshing.', ingredients: 'Watermelon, fresh mint, lime juice, pink Himalayan salt', bestseller: false },
  { id: 18, name: 'Açaí Power Bowl', cat: 'smoothies', price: 260, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHbl4hwkhwYP5FqUokx8MlLI0C5IfuvlW9ww&s', desc: 'Thick blended açaí base topped with granola, fresh fruits, chia seeds, and a drizzle of honey.', ingredients: 'Açaí, banana, granola, kiwi, strawberry, chia seeds, honey', bestseller: true },

  // COOKIES
  { id: 19, name: 'Classic Choco Chip', cat: 'cookies', price: 65, img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80', desc: 'Crispy edges, gooey centre, chunks of 70% dark chocolate. Baked fresh every morning. A true classic.', ingredients: 'Butter, brown sugar, egg, vanilla, flour, dark chocolate chips, sea salt', bestseller: true },
  { id: 20, name: 'Espresso Walnut', cat: 'cookies', price: 70, img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80', desc: 'Coffee-forward cookies packed with toasted walnuts and a dusting of cocoa powder. Bold and nutty.', ingredients: 'Espresso powder, walnuts, butter, flour, brown sugar, cacao', bestseller: false },
  { id: 21, name: 'Lemon Zest Shortbread', cat: 'cookies', price: 60, img: 'https://cdn.loveandlemons.com/wp-content/uploads/2016/12/IMG_2016_12_10_09097.jpg', desc: 'Buttery Scottish-style shortbread brightened with lemon zest and a whisper of fleur de sel.', ingredients: 'Butter, flour, icing sugar, lemon zest, fleur de sel', bestseller: false },
  { id: 22, name: 'Double Chocolate Brownie Cookie', cat: 'cookies', price: 75, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6eUEaFSGGYEopvJhXyJVPtVQTW7nK45EyLA&s', desc: 'Half cookie, half brownie — fudgy, crinkle-topped, with white and dark chocolate chips.', ingredients: 'Dutch cocoa, butter, eggs, sugar, white & dark chocolate chips', bestseller: true },
  { id: 23, name: 'Oat & Raisin', cat: 'cookies', price: 58, img: 'https://www.recipetineats.com/tachyon/2016/07/Oatmeal-Raisin-Cookies_3-SQ.jpg', desc: 'Chewy rolled oat cookies with plump golden raisins and a hint of cinnamon and nutmeg.', ingredients: 'Rolled oats, raisins, cinnamon, nutmeg, butter, honey', bestseller: false },
  { id: 24, name: 'Hazelnut Praline', cat: 'cookies', price: 80, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbmh7Rpiw1GSevHZudNQEn8oou5iollIjPBA&s', desc: 'Sandwiched shortbread filled with homemade hazelnut praline cream. A French-inspired treat.', ingredients: 'Hazelnuts, butter, flour, praline paste, cream', bestseller: false },

  // PIZZA
  { id: 25, name: 'Margherita Classica', cat: 'pizza', price: 320, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', desc: 'San Marzano tomato sauce, fresh buffalo mozzarella, and fragrant basil on a hand-stretched sourdough crust.', ingredients: 'Sourdough base, San Marzano tomatoes, buffalo mozzarella, fresh basil, EVOO', bestseller: true },
  { id: 26, name: 'Truffle Mushroom', cat: 'pizza', price: 420, img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', desc: 'White cream base with sautéed wild mushrooms, truffle oil, fresh thyme, and Parmesan shavings. Luxurious.', ingredients: 'Cream base, wild mushrooms, truffle oil, Parmesan, thyme, garlic', bestseller: true },
  { id: 27, name: 'BBQ Chicken', cat: 'pizza', price: 390, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', desc: 'Smoky BBQ sauce, chargrilled chicken, caramelised onions, jalapeños, and mozzarella.', ingredients: 'BBQ sauce, grilled chicken breast, red onion, jalapeño, mozzarella, coriander', bestseller: false },
  { id: 28, name: 'Caprese & Pesto', cat: 'pizza', price: 370, img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&q=80', desc: 'Vibrant basil pesto base, cherry tomatoes, fresh mozzarella, rocket, and a balsamic glaze finish.', ingredients: 'Basil pesto, cherry tomatoes, fresh mozzarella, rocket, balsamic glaze', bestseller: false },
  { id: 29, name: 'Four Cheese', cat: 'pizza', price: 430, img: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=400&q=80', desc: 'A cheese lover\'s dream — mozzarella, gorgonzola, aged cheddar, and Parmesan on a thin, crispy base.', ingredients: 'Mozzarella, gorgonzola, mature cheddar, Parmesan, olive oil, black pepper', bestseller: false },
  { id: 30, name: 'Arrabbiata Sausage', cat: 'pizza', price: 400, img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80', desc: 'Spicy San Marzano arrabbiata sauce, Italian sausage crumbles, roasted peppers, and smoked scamorza.', ingredients: 'Arrabbiata sauce, Italian pork sausage, roasted bell peppers, scamorza, chilli flakes', bestseller: false },

  // PASTA
  { id: 31, name: 'Spaghetti Carbonara', cat: 'pasta', price: 310, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9KvmihSbogLiTxAgkioSKOO8aHCnkHfDwLA&s', desc: 'Authentic Roman carbonara with guanciale, Pecorino Romano, egg yolk, and coarsely ground black pepper.', ingredients: 'Spaghetti, guanciale, Pecorino Romano, egg yolks, black pepper', bestseller: true },
  { id: 32, name: 'Pesto Penne', cat: 'pasta', price: 290, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFVLbAqaeaCvscSoOytwoNvTdfVmZOhC6W7w&s', desc: 'Al dente penne tossed in house-made Genovese basil pesto with roasted cherry tomatoes and pine nuts.', ingredients: 'Penne, basil pesto, cherry tomatoes, pine nuts, Parmesan, EVOO', bestseller: false },
  { id: 33, name: 'Truffle Mac & Cheese', cat: 'pasta', price: 350, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHNwQs_uZ2p0mJUQojEWtaQOZCArk-TD_K6w&s', desc: 'Elbow macaroni in a triple-cheese béchamel enriched with white truffle oil and topped with toasted breadcrumbs.', ingredients: 'Macaroni, cheddar, Gruyère, Parmesan, truffle oil, panko breadcrumbs', bestseller: true },
  { id: 34, name: 'Arrabiata Linguine', cat: 'pasta', price: 280, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQQ7Ib7ntrRhQZw4uWaGilDy1Exgro0jq3ow&s', desc: 'Tossed in a fiery tomato and garlic sauce with chilli flakes, olives, and capers. Simple, spicy, satisfying.', ingredients: 'Linguine, San Marzano tomatoes, garlic, chilli flakes, Kalamata olives, capers', bestseller: false },
  { id: 35, name: 'Mushroom Risotto', cat: 'pasta', price: 340, img: 'https://www.allrecipes.com/thmb/854efwMYEwilYjKr0FiF4FkwBvM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/85389-gourmet-mushroom-risotto-DDMFS-4x3-a8a80a8deb064c6a8f15452b808a0258.jpg', desc: 'Creamy Arborio rice slow-cooked in white wine and vegetable stock with porcini and cremini mushrooms.', ingredients: 'Arborio rice, porcini mushrooms, cremini mushrooms, white wine, Parmesan, shallots', bestseller: false },
  { id: 36, name: 'Aglio e Olio', cat: 'pasta', price: 260, img: 'https://www.sharmispassions.com/wp-content/uploads/2021/12/spaghetti-aglio-e-olio4.jpg', desc: 'The simplest, most elegant pasta — spaghetti tossed in golden garlic, chilli, parsley, and the best EVOO.', ingredients: 'Spaghetti, garlic, extra virgin olive oil, chilli, flat-leaf parsley, sea salt', bestseller: false },

  // CHEESECAKE
  { id: 37, name: 'New York Classic', cat: 'cheesecake', price: 220, img: 'https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=400&q=80', desc: 'Dense, tangy cream cheese filling on a buttery Graham cracker crust. The gold standard of cheesecakes.', ingredients: 'Cream cheese, eggs, sugar, vanilla, Graham cracker crust, sour cream topping', bestseller: true },
  { id: 38, name: 'Mango Passion', cat: 'cheesecake', price: 240, img: 'https://i0.wp.com/www.familytabletreasures.com/wp-content/uploads/2019/04/mangopassionfruitcheesecake5WM.jpg?resize=700%2C715&ssl=1', desc: 'Light no-bake cheesecake with a mango-passion fruit curd layer and a coconut biscuit base. Tropical bliss.', ingredients: 'Cream cheese, mango purée, passion fruit, coconut biscuit base, gelatin', bestseller: true },
  { id: 39, name: 'Chocolate Espresso', cat: 'cheesecake', price: 250, img: 'https://bakerbynature.com/wp-content/uploads/2018/08/No-BakeEspressoChocolateCheesecake-1-of-1.jpg', desc: 'Bittersweet chocolate cheesecake with an espresso ripple and dark Oreo base. Intense and irresistible.', ingredients: 'Cream cheese, dark chocolate, espresso, Oreo crust, chocolate ganache', bestseller: false },
  { id: 40, name: 'Blueberry Swirl', cat: 'cheesecake', price: 235, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80', desc: 'Vanilla bean cheesecake marbled with wild blueberry compote on a golden digestive biscuit base.', ingredients: 'Cream cheese, vanilla bean, blueberry compote, digestive biscuit crust', bestseller: false },
  { id: 41, name: 'Burnt Basque', cat: 'cheesecake', price: 260, img: 'https://www.okonomikitchen.com/wp-content/uploads/2025/05/basque-cheesecake-4.jpg', desc: 'The iconic Basque burnt cheesecake — caramelised top, jiggly soft centre, no base. Pure flavour.', ingredients: 'Cream cheese, heavy cream, eggs, sugar, a touch of flour', bestseller: true },
  { id: 42, name: 'Strawberry Fields', cat: 'cheesecake', price: 230, img: 'https://inbloombakery.com/wp-content/uploads/2025/03/stawberry-cheesecake-20-683x1024.jpg', desc: 'Classic baked cheesecake crowned with glazed fresh strawberries and a roasted strawberry compote.', ingredients: 'Cream cheese, eggs, vanilla, strawberry glaze, shortbread crust', bestseller: false },

  // BURGER
  { id: 43, name: 'Aroma Classic Burger', cat: 'burger', price: 280, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', desc: 'A 180g beef patty, aged cheddar, lettuce, tomato, pickles, and our house smash sauce in a brioche bun.', ingredients: 'Beef patty, aged cheddar, lettuce, tomato, pickles, smash sauce, brioche bun', bestseller: true },
  { id: 44, name: 'Crispy Chicken Burger', cat: 'burger', price: 295, img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80', desc: 'Double-battered fried chicken thigh with gochujang mayo, coleslaw, and sliced pickles. Addictively crunchy.', ingredients: 'Chicken thigh, seasoned batter, gochujang mayo, coleslaw, pickles, potato bun', bestseller: true },
  { id: 45, name: 'Mushroom Swiss', cat: 'burger', price: 310, img: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&q=80', desc: 'Beef patty smothered in sautéed mushrooms, Swiss Emmental, caramelised onions, and Dijon aioli.', ingredients: 'Beef patty, Swiss Emmental, sautéed mushrooms, caramelised onions, Dijon aioli', bestseller: false },
  { id: 46, name: 'Veggie Beetroot Burger', cat: 'burger', price: 260, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCGvGnNmvmxfwjmjr9Dnvm5tea-RedWPBSPw&s', desc: 'Housemade black bean and beetroot patty with avocado smash, pickled red onion, and chipotle sauce.', ingredients: 'Black bean, beetroot patty, avocado, pickled red onion, chipotle sauce, whole wheat bun', bestseller: false },
  { id: 47, name: 'BBQ Bacon Stack', cat: 'burger', price: 340, img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', desc: 'Double beef patties, crispy bacon, smoked gouda, onion rings, and a smoky bourbon BBQ sauce.', ingredients: 'Double beef patties, bacon, smoked gouda, onion rings, bourbon BBQ sauce, brioche bun', bestseller: false },
  { id: 48, name: 'Paneer Tikka Burger', cat: 'burger', price: 275, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSddZFHi4o9qZfKX2Veadp1ExQfWmtCCff2Ww&s', desc: 'Chargrilled marinated paneer in a spiced yoghurt tikka with mint chutney and red onion rings.', ingredients: 'Paneer, tikka marinade, mint chutney, red onion, cucumber raita, sesame bun', bestseller: true },

  // FRIES
  { id: 49, name: 'Classic Salted Fries', cat: 'fries', price: 120, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBqYVQ1wtoJGfdTv3BxjTS5aGvDFb0VMlsFA&s', desc: 'Double-fried golden potato strips seasoned with sea salt flakes. Simple, perfect, impossible to stop eating.', ingredients: 'Russet potatoes, sunflower oil, sea salt, optional dip', bestseller: true },
  { id: 50, name: 'Loaded Cheese Fries', cat: 'fries', price: 185, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThHdznCrdfH-FJFmT8fUGK-zVzdt5dCIpXqg&s', desc: 'Crispy fries drenched in warm cheddar-jalapeño cheese sauce, topped with spring onions and crispy bacon bits.', ingredients: 'Fries, cheddar cheese sauce, jalapeños, bacon bits, spring onions, sour cream', bestseller: true },
  { id: 51, name: 'Truffle Parmesan Fries', cat: 'fries', price: 210, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGPCqdAc4RIuyGBdRwaGW0cGTE4m9krViB_Q&s', desc: 'Shoestring fries tossed in truffle oil and freshly grated Parmesan with a side of garlic aioli.', ingredients: 'Shoestring fries, white truffle oil, Parmesan, garlic aioli, parsley', bestseller: false },
  { id: 52, name: 'Masala Street Fries', cat: 'fries', price: 145, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH58ViTumLHizhxuDKbJfb-I-hiT4bOLdkDg&s', desc: 'Crispy fries tossed in our secret chaat masala blend with a squeeze of lime and mint chutney drizzle.', ingredients: 'Fries, chaat masala, chilli powder, lime, mint chutney, tamarind drizzle', bestseller: true },
  { id: 53, name: 'Sweet Potato Fries', cat: 'fries', price: 155, img: 'https://aubreyskitchen.com/wp-content/uploads/2021/03/air-fryer-frozen-sweet-potato-fries.jpg', desc: 'Oven-baked sweet potato fries with smoked paprika and a side of honey-sriracha dipping sauce.', ingredients: 'Sweet potatoes, smoked paprika, olive oil, honey-sriracha sauce', bestseller: false },
  { id: 54, name: 'Waffle Fries Basket', cat: 'fries', price: 160, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlygRoois2rMeEsyH8EPBCiv9YsQfmE8DRmQ&s', desc: 'Thick-cut waffle-patterned fries with extra crunch, served with a trio of dips: ketchup, ranch, and BBQ.', ingredients: 'Potato, vegetable oil, sea salt, ketchup, ranch dip, BBQ sauce', bestseller: false },
];

// Gallery images
const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', caption: 'Our roastery in the morning light' },
  { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', caption: 'A cozy corner for two' },
  { url: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80', caption: 'The art of latte' },
  { url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80', caption: 'Bean to cup perfection' },
  { url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80', caption: 'Sunday morning vibes' },
  { url: 'https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=600&q=80', caption: 'Fresh bakes every morning' },
  { url: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=600&q=80', caption: 'Summer smoothie season' },
  { url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80', caption: 'Stone-baked to perfection' },
  { url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80', caption: 'Made fresh in our kitchen' },
  { url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', caption: 'The ultimate stack' },
  { url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80', caption: 'Espresso: pure artistry' },
  { url: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=600&q=80', caption: 'Matcha mornings' },
];

// ============================================================
// STATE
// ============================================================
let cart = JSON.parse(localStorage.getItem('cafeAromaCart') || '[]');
let orderType = localStorage.getItem('cafeAromaOrderType') || 'dine';
let selectedPayment = '';
let currentLightboxIdx = 0;

// ============================================================
// AUTH HELPERS
// ============================================================
function requireAuth() {
  if (!localStorage.getItem('cafeAromaUser')) {
    window.location.href = 'index.html';
  }
}

function handleLogout() {
  localStorage.removeItem('cafeAromaUser');
  localStorage.removeItem('cafeAromaRememberedUser');
  sessionStorage.removeItem('cafeAromaSessionUser');

  window.location.href = 'index.html';
}
// ============================================================
// INIT
// ============================================================
function initPage() {
  // Check dark mode
  if (localStorage.getItem('cafeAromaDark') === 'true') {
    document.body.classList.add('dark');
  }

  // Header scroll
  const header = document.getElementById('mainHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  // Update profile
  const user = JSON.parse(localStorage.getItem('cafeAromaUser') || '{}');
  if (user.name) {
    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('profileName', user.name.split(' ')[0]);
    setEl('profileAvatar', initials);
    setEl('profileAvatarLg', initials);
    setEl('profileFullName', user.name);
    setEl('profileEmail', user.email || '');
  }

  // Update cart count
  updateCartUI();

  // Restore order type
  setOrderType(orderType, true);

  // Close profile dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const wrap = document.querySelector('.profile-wrap');
    if (wrap && !wrap.contains(e.target)) {
      const dd = document.getElementById('profileDropdown');
      if (dd) dd.classList.remove('open');
    }
  });
}

// ============================================================
// DARK MODE
// ============================================================
function toggleDark() {
  document.body.classList.toggle('dark');
  localStorage.setItem('cafeAromaDark', document.body.classList.contains('dark'));
}

// ============================================================
// MOBILE NAV
// ============================================================
function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('open');
}

// ============================================================
// PROFILE DROPDOWN
// ============================================================
function toggleProfile() {
  const dd = document.getElementById('profileDropdown');
  if (dd) dd.classList.toggle('open');
}

// ============================================================
// ORDER TYPE
// ============================================================
function setOrderType(type, silent) {
  orderType = type;
  if (!silent) localStorage.setItem('cafeAromaOrderType', type);
  ['dine','takeaway','delivery'].forEach(t => {
    const btn = document.getElementById('ot-' + t);
    if (btn) btn.classList.toggle('active', t === type);
  });
  const addrWrap = document.getElementById('deliveryAddressWrap');
  if (addrWrap) addrWrap.style.display = type === 'delivery' ? 'block' : 'none';
}

// ============================================================
// CART
// ============================================================
function saveCart() {
  localStorage.setItem('cafeAromaCart', JSON.stringify(cart));
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${item.name} added to cart 🛒`);
  // Bump animation
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    countEl.classList.remove('bump');
    void countEl.offsetWidth;
    countEl.classList.add('bump');
  }
}

function changeQty(itemId, delta) {
  const idx = cart.findIndex(c => c.id === itemId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  updateCartUI();
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  if (countEl) countEl.textContent = totalItems;

  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <p style="font-size:.85rem;margin-top:.3rem;color:var(--muted)">Add some delicious items!</p>
      </div>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price * item.qty}</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑</button>
      </div>`).join('');
  }
  if (cartTotalEl) cartTotalEl.textContent = '₹' + getCartTotal();
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartSidebar').classList.add('open');
  updateCartUI();
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartSidebar').classList.remove('open');
}

// ============================================================
// CHECKOUT
// ============================================================
function openCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  closeCart();

  // Build summary
  const summaryEl = document.getElementById('checkoutOrderSummary');
  if (summaryEl) {
    summaryEl.innerHTML = cart.map(item =>
      `<div class="checkout-summary-item">
        <span>${item.name} × ${item.qty}</span>
        <span>₹${item.price * item.qty}</span>
      </div>`
    ).join('');
  }

  const checkoutTotalEl = document.getElementById('checkoutTotal');
  if (checkoutTotalEl) checkoutTotalEl.textContent = '₹' + getCartTotal();

  // Build payment options based on order type
  buildPaymentOptions();

  document.getElementById('checkoutOverlay').style.display = 'flex';
}

function buildPaymentOptions() {
  const isDelivery = orderType === 'delivery';
  const opts = isDelivery
    ? [{ id: 'cod', label: '💵 Cash on Delivery' }, { id: 'upi', label: '📱 UPI' }]
    : [{ id: 'cash', label: '💵 Cash' }, { id: 'upi', label: '📱 UPI' }];

  const payOpts = document.getElementById('paymentOptions');
  if (!payOpts) return;
  payOpts.innerHTML = opts.map(o =>
    `<div class="payment-opt ${selectedPayment === o.id ? 'selected' : ''}" onclick="selectPayment('${o.id}')">${o.label}</div>`
  ).join('');
  selectedPayment = '';
  const upiEl = document.getElementById('upiSection');
  if (upiEl) upiEl.style.display = 'none';
}

function selectPayment(type) {
  selectedPayment = type;
  document.querySelectorAll('.payment-opt').forEach(el => el.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  const upiEl = document.getElementById('upiSection');
  if (upiEl) upiEl.style.display = type === 'upi' ? 'block' : 'none';
}

function closeCheckout() {
  document.getElementById('checkoutOverlay').style.display = 'none';
}

function placeOrder() {
  if (!selectedPayment) { showToast('Please select a payment method!'); return; }

  // Build order object
  const orderItems = cart.map(item => ({
    name: item.name,
    qty: item.qty,
    price: item.price,
    total: item.price * item.qty
  }));
  const total = getCartTotal();
  const orderId = 'ORD' + Date.now().toString().slice(-6);
  const orderDate = new Date().toLocaleString('en-IN');

  const order = {
    id: orderId,
    date: orderDate,
    items: orderItems,
    total,
    payment: selectedPayment,
    orderType
  };

  // Console bill
  console.log('\n===== ORDER SUMMARY =====');
  console.log(`Order ID: ${orderId}`);
  console.log(`Date: ${orderDate}`);
  orderItems.forEach(item => console.log(`  ${item.name} x${item.qty} = ₹${item.total}`));
  console.log(`  Total = ₹${total}`);
  console.log('=========================\n');

  // Save to user history
  const user = JSON.parse(localStorage.getItem('cafeAromaUser') || '{}');
  if (user.email) {
    const users = JSON.parse(localStorage.getItem('cafeAromaUsers') || '[]');
    const idx = users.findIndex(u => u.email === user.email);
    if (idx !== -1) {
      if (!users[idx].orders) users[idx].orders = [];
      users[idx].orders.unshift(order);
      localStorage.setItem('cafeAromaUsers', JSON.stringify(users));
      user.orders = users[idx].orders;
      localStorage.setItem('cafeAromaUser', JSON.stringify(user));
    }
  }

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();

  closeCheckout();
  showToast(`🎉 Order ${orderId} placed successfully!`);
  setTimeout(() => alert(`✅ Order Placed!\n\nOrder ID: ${orderId}\nTotal: ₹${total}\nPayment: ${selectedPayment.toUpperCase()}\n\nThank you for choosing Cafe Aroma! ☕`), 500);
}

// ============================================================
// ORDER HISTORY
// ============================================================
function openOrderHistory() {
  const user = JSON.parse(localStorage.getItem('cafeAromaUser') || '{}');
  const orders = user.orders || [];
  const contentEl = document.getElementById('orderHistoryContent');

  if (!contentEl) return;
  const dd = document.getElementById('profileDropdown');
  if (dd) dd.classList.remove('open');

  if (orders.length === 0) {
    contentEl.innerHTML = '<div class="no-orders">📦 No orders yet. Start exploring our menu!</div>';
  } else {
    contentEl.innerHTML = orders.map(order => `
      <div class="order-history-item">
        <h4>🧾 ${order.id} · ${order.date} · ${order.orderType ? order.orderType.toUpperCase() : ''}</h4>
        <div class="order-items-list">
          ${order.items.map(i => `${i.name} × ${i.qty} = ₹${i.total}`).join('<br>')}
        </div>
        <div class="order-total">💰 Total: ₹${order.total} · ${order.payment ? order.payment.toUpperCase() : ''}</div>
      </div>`).join('');
  }

  document.getElementById('orderHistoryOverlay').style.display = 'flex';
}

function closeOrderHistory() {
  document.getElementById('orderHistoryOverlay').style.display = 'none';
}

// ============================================================
// ITEM DETAIL MODAL
// ============================================================
function openItemDetail(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const contentEl = document.getElementById('itemDetailContent');
  if (contentEl) {
    contentEl.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="item-detail-img" loading="lazy">
      <div class="item-detail-body">
        <h3>${item.name}</h3>
        <div class="item-detail-price">₹${item.price}</div>
        <p class="item-detail-desc">${item.desc}</p>
        <p class="item-detail-ingredients">🌿 <strong>Ingredients:</strong> ${item.ingredients}</p>
        <button class="btn-primary full-width" onclick="addToCart(${item.id}); closeItemDetail();">Add to Cart 🛒</button>
      </div>`;
  }
  document.getElementById('itemDetailOverlay').style.display = 'flex';
}

function closeItemDetail() {
  document.getElementById('itemDetailOverlay').style.display = 'none';
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================================
// RENDER HELPERS
// ============================================================
function renderItemCard(item) {
  return `
    <div class="item-card">
      <div class="item-card-img-wrap">
        <img src="${item.img}" alt="${item.name}" class="item-card-img" loading="lazy">
        <span class="item-card-cat">${item.cat.charAt(0).toUpperCase() + item.cat.slice(1)}</span>
      </div>
      <div class="item-card-body">
        <div class="item-card-name">${item.name}</div>
        <div class="item-card-desc">${item.desc.substring(0, 80)}…</div>
        <div class="item-card-footer">
          <span class="item-card-price">₹${item.price}</span>
          <div class="item-card-actions">
            <button class="btn-detail" onclick="openItemDetail(${item.id})">Details</button>
            <button class="btn-add" onclick="addToCart(${item.id})">+ Add</button>
          </div>
        </div>
      </div>
    </div>`;
}

// ============================================================
// HOME PAGE
// ============================================================
function renderBestsellers() {
  const grid = document.getElementById('bestsellersGrid');
  if (!grid) return;
  const items = MENU_ITEMS.filter(i => i.bestseller).slice(0, 8);
  grid.innerHTML = items.map(renderItemCard).join('');
}

// ============================================================
// SEARCH
// ============================================================
function handleSearch(query) {
  const resultsEl = document.getElementById('searchResults');
  if (!resultsEl) return;
  const q = query.trim().toLowerCase();
  if (!q) { resultsEl.style.display = 'none'; return; }
  const matches = MENU_ITEMS.filter(i =>
    i.name.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
  ).slice(0, 6);
  if (matches.length === 0) {
    resultsEl.style.display = 'none'; return;
  }
  resultsEl.style.display = 'block';
  resultsEl.innerHTML = matches.map(item => `
    <div class="search-result-item" onclick="openItemDetail(${item.id}); document.getElementById('searchResults').style.display='none'; document.getElementById('searchInput').value='';">
      <img src="${item.img}" alt="${item.name}" class="search-result-img" loading="lazy">
      <div>
        <div class="search-result-name">${item.name}</div>
        <div class="search-result-price">₹${item.price} · ${item.cat}</div>
      </div>
    </div>`).join('');
}

// Close search on outside click
document.addEventListener('click', (e) => {
  const sw = document.querySelector('.search-wrap');
  const sr = document.getElementById('searchResults');
  if (sw && sr && !sw.contains(e.target)) sr.style.display = 'none';
});

// ============================================================
// MENU PAGE
// ============================================================
function renderMenuPage() {
  // Check URL param for category filter
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat') || 'all';
  filterMenu(cat);
}

function filterMenu(cat) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });

  const items = cat === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === cat);

  if (items.length === 0) {
    grid.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--muted)">No items found.</p>';
    return;
  }

  // Group by category if showing all
  if (cat === 'all') {
    const cats = [...new Set(MENU_ITEMS.map(i => i.cat))];
    grid.innerHTML = '';
    cats.forEach(c => {
      const catItems = MENU_ITEMS.filter(i => i.cat === c);
      const header = document.createElement('div');
      header.style.cssText = 'grid-column:1/-1;padding:1.5rem 0 .5rem;';
      header.innerHTML = `<h3 style="font-family:\'Playfair Display\',serif;font-style:italic;font-size:1.6rem;color:var(--espresso)">${c.charAt(0).toUpperCase() + c.slice(1)}</h3><hr style="border-color:var(--border);margin-top:.4rem;">`;
      grid.appendChild(header);
      catItems.forEach(item => {
        const div = document.createElement('div');
        div.innerHTML = renderItemCard(item);
        grid.appendChild(div.firstElementChild);
      });
    });
  } else {
    grid.innerHTML = items.map(renderItemCard).join('');
  }
}

// ============================================================
// GALLERY
// ============================================================
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = GALLERY_IMAGES.map((img, idx) => `
    <div class="gallery-item" onclick="openLightbox(${idx})">
      <img src="${img.url}" alt="${img.caption}" loading="lazy">
      <div class="gallery-item-overlay">🔍</div>
    </div>`).join('');
}

let lightboxImages = GALLERY_IMAGES;
function openLightbox(idx) {
  currentLightboxIdx = idx;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!lb || !img) return;
  img.src = lightboxImages[idx].url;
  if (cap) cap.textContent = lightboxImages[idx].caption;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNav(delta) {
  currentLightboxIdx = (currentLightboxIdx + delta + lightboxImages.length) % lightboxImages.length;
  openLightbox(currentLightboxIdx);
}

// Keyboard nav for lightbox
document.addEventListener('keydown', (e) => {
  const lb = document.getElementById('lightbox');
  if (!lb || !lb.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
  if (e.key === 'Escape') closeLightbox();
});
  // Check login status
  const rememberedUser = localStorage.getItem('cafeAromaRememberedUser');
  const sessionUser = sessionStorage.getItem('cafeAromaSessionUser');

  if (rememberedUser || sessionUser) {
    window.location.href = 'home.html';
  }

  // Show Forms
  function showTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));

    if (tab === 'login') {
      document.querySelectorAll('.auth-tab')[0].classList.add('active');
      document.getElementById('loginForm').classList.add('active');
    }

    else if (tab === 'signup') {
      document.querySelectorAll('.auth-tab')[1].classList.add('active');
      document.getElementById('signupForm').classList.add('active');
    }
  }

  // Forgot Password Form
  function showForgotPassword() {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));

    document.getElementById('forgotForm').classList.add('active');
  }

  // LOGIN
  function handleLogin() {

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    const errEl = document.getElementById('loginError');

    errEl.classList.add('hidden');

    if (!email || !password) {
      errEl.textContent = 'Please fill in all fields.';
      errEl.classList.remove('hidden');
      return;
    }

    const users = JSON.parse(localStorage.getItem('cafeAromaUsers') || '[]');

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      errEl.textContent = 'Invalid email or password.';
      errEl.classList.remove('hidden');
      return;
    }

    // Remember Me Logic
    if (rememberMe) {
  localStorage.setItem(
    'cafeAromaRememberedUser',
    JSON.stringify(user)
  );
} else {
  sessionStorage.setItem(
    'cafeAromaSessionUser',
    JSON.stringify(user)
  );
}

// IMPORTANT
localStorage.setItem(
  'cafeAromaUser',
  JSON.stringify(user)
);

    window.location.href = 'home.html';
  }

  // SIGNUP
  function handleSignup() {

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    const errEl = document.getElementById('signupError');

    errEl.classList.add('hidden');

    if (!name || !email || !password || !confirm) {
      errEl.textContent = 'Please fill in all fields.';
      errEl.classList.remove('hidden');
      return;
    }

    if (password.length < 6) {
      errEl.textContent = 'Password must be at least 6 characters.';
      errEl.classList.remove('hidden');
      return;
    }

    if (password !== confirm) {
      errEl.textContent = 'Passwords do not match.';
      errEl.classList.remove('hidden');
      return;
    }

    const users = JSON.parse(
      localStorage.getItem('cafeAromaUsers') || '[]'
    );

    if (users.find(u => u.email === email)) {
      errEl.textContent =
        'An account with this email already exists.';
      errEl.classList.remove('hidden');
      return;
    }

    const newUser = {
      name,
      email,
      password,
      orders: []
    };

    users.push(newUser);

    localStorage.setItem(
      'cafeAromaUsers',
      JSON.stringify(users)
    );

    localStorage.setItem(
  'cafeAromaRememberedUser',
  JSON.stringify(newUser)
);

localStorage.setItem(
  'cafeAromaUser',
  JSON.stringify(newUser)
);
    window.location.href = 'home.html';
  }

  // RESET PASSWORD
  function resetPassword() {

    const email = document.getElementById('forgotEmail').value.trim();

    const newPassword =
      document.getElementById('forgotPassword').value;

    const confirmPassword =
      document.getElementById('forgotConfirm').value;

    const errEl = document.getElementById('forgotError');

    errEl.classList.add('hidden');

    if (!email || !newPassword || !confirmPassword) {
      errEl.textContent = 'Please fill in all fields.';
      errEl.classList.remove('hidden');
      return;
    }

    if (newPassword.length < 6) {
      errEl.textContent =
        'Password must be at least 6 characters.';
      errEl.classList.remove('hidden');
      return;
    }

    if (newPassword !== confirmPassword) {
      errEl.textContent = 'Passwords do not match.';
      errEl.classList.remove('hidden');
      return;
    }

    let users = JSON.parse(
      localStorage.getItem('cafeAromaUsers') || '[]'
    );

    const userIndex = users.findIndex(
      u => u.email === email
    );

    if (userIndex === -1) {
      errEl.textContent = 'No account found with this email.';
      errEl.classList.remove('hidden');
      return;
    }

    users[userIndex].password = newPassword;

    localStorage.setItem(
      'cafeAromaUsers',
      JSON.stringify(users)
    );

    alert('Password reset successful!');

    showTab('login');
  }

  // Forgot Password Popup
function showForgotPassword() {

  const email = prompt("Enter your registered email:");

  if (!email) return;

  let users = JSON.parse(
    localStorage.getItem('cafeAromaUsers') || '[]'
  );

  const userIndex = users.findIndex(
    u => u.email === email.trim()
  );

  if (userIndex === -1) {
    alert("No account found with this email.");
    return;
  }

  const newPassword = prompt("Enter your new password:");

  if (!newPassword) return;

  if (newPassword.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  const confirmPassword = prompt("Confirm your new password:");

  if (!confirmPassword) return;

  if (newPassword !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  users[userIndex].password = newPassword;

  localStorage.setItem(
    'cafeAromaUsers',
    JSON.stringify(users)
  );

  alert("Password reset successful!");
}
// ============================================================
// REVIEWS SYSTEM
// ============================================================

function loadReviews() {
  const reviewsContainer = document.getElementById('reviewsContainer');

  if (!reviewsContainer) return;

  const reviews = JSON.parse(localStorage.getItem('cafeAromaReviews')) || [];

  if (reviews.length === 0) {
    reviewsContainer.innerHTML = `
      <p style="text-align:center; color: var(--muted);">
        No reviews yet. Be the first to share your experience!
      </p>
    `;
    return;
  }

  reviewsContainer.innerHTML = reviews
    .reverse()
    .map(review => `
      <div class="review-card">
        <div class="review-name">${review.name}</div>

        <div class="review-text">
          ${review.text}
        </div>

        <div class="review-date">
          ${review.date}
        </div>
      </div>
    `)
    .join('');
}

function addReview() {
  const nameInput = document.getElementById('reviewName');
  const textInput = document.getElementById('reviewText');

  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  if (!name || !text) {
    alert('Please fill all fields.');
    return;
  }

  const reviews = JSON.parse(localStorage.getItem('cafeAromaReviews')) || [];

  const newReview = {
    name,
    text,
    date: new Date().toLocaleDateString()
  };

  reviews.push(newReview);

  localStorage.setItem(
    'cafeAromaReviews',
    JSON.stringify(reviews)
  );

  nameInput.value = '';
  textInput.value = '';

  loadReviews();

  alert('Review submitted successfully!');
}

// Load reviews automatically
document.addEventListener('DOMContentLoaded', loadReviews);

// ============================================================
//  RESERVATIONS
// ============================================================

// function submitReservation() {
//   const user = JSON.parse(localStorage.getItem('cafeAromaUser') || 'null');
//   if (!user) { showToast('Please log in first.'); return; }

//   const name    = document.getElementById('resName')?.value.trim();
//   const phone   = document.getElementById('resPhone')?.value.trim();
//   const date    = document.getElementById('resDate')?.value;
//   const time    = document.getElementById('resTime')?.value;
//   const guests  = document.getElementById('resGuests')?.value;
//   const note    = document.getElementById('resNote')?.value.trim();

//   if (!name || !phone || !date || !time || !guests) {
//     showToast('Please fill in all required fields.');
//     return;
//   }

//   // Build reservation object
//   const reservation = {
//     id: 'RES-' + Date.now(),
//     name, phone, date, time, guests,
//     note: note || '',
//     status: 'Confirmed',
//     createdAt: new Date().toISOString()
//   };

//   // Save to user's reservations list
//   const allReservations = JSON.parse(localStorage.getItem('cafeAromaReservations') || '{}');
//   if (!allReservations[user.email]) allReservations[user.email] = [];
//   allReservations[user.email].unshift(reservation);
//   localStorage.setItem('cafeAromaReservations', JSON.stringify(allReservations));

//   // Show success message and clear form
//   const successEl = document.getElementById('reservationSuccess');
//   if (successEl) successEl.classList.remove('hidden');
//   document.getElementById('resName').value    = user.name || '';
//   document.getElementById('resPhone').value   = '';
//   document.getElementById('resDate').value    = '';
//   document.getElementById('resTime').value    = '';
//   document.getElementById('resGuests').value  = '';
//   document.getElementById('resNote').value    = '';

//   showToast('🍽️ Table reserved successfully!');
// }

// function openReservations() {
//   // Close profile dropdown
//   const dd = document.getElementById('profileDropdown');
//   if (dd) dd.classList.remove('open');

//   const user = JSON.parse(localStorage.getItem('cafeAromaUser') || 'null');
//   const overlay = document.getElementById('reservationsOverlay');
//   const content = document.getElementById('reservationsContent');
//   if (!overlay || !content) return;

//   const allReservations = JSON.parse(localStorage.getItem('cafeAromaReservations') || '{}');
//   const userRes = (user && allReservations[user.email]) ? allReservations[user.email] : [];

//   if (userRes.length === 0) {
//     content.innerHTML = '<div class="no-reservations">🗓️ No reservations yet.<br><a href="contact.html" style="color:var(--caramel);font-weight:700;">Reserve a table</a></div>';
//   } else {
//     content.innerHTML = userRes.map(r => `
//       <div class="reservation-card" id="rescard-${r.id}">
//         <div class="res-header">
//           <span class="res-id">${r.id}</span>
//           <span class="res-status ${r.status === 'Cancelled' ? 'cancelled' : ''}">${r.status}</span>
//         </div>
//         <div class="res-detail">👤 <strong>${r.name}</strong> &nbsp;·&nbsp; 📞 ${r.phone}</div>
//         <div class="res-detail">📅 ${formatResDate(r.date)} &nbsp;·&nbsp; ⏰ ${formatResTime(r.time)}</div>
//         <div class="res-detail">👥 ${r.guests} Guest${r.guests === '1' ? '' : 's'}</div>
//         ${r.note ? `<div class="res-note">📝 ${r.note}</div>` : ''}
//         ${r.status !== 'Cancelled' ? `<button class="res-cancel-btn" onclick="cancelReservation('${r.id}')">Cancel Reservation</button>` : ''}
//       </div>
//     `).join('');
//   }

//   overlay.style.display = 'flex';
// }

// function closeReservations() {
//   const overlay = document.getElementById('reservationsOverlay');
//   if (overlay) overlay.style.display = 'none';
// }

// function cancelReservation(id) {
//   const user = JSON.parse(localStorage.getItem('cafeAromaUser') || 'null');
//   if (!user) return;
//   if (!confirm('Are you sure you want to cancel this reservation?')) return;

//   const allReservations = JSON.parse(localStorage.getItem('cafeAromaReservations') || '{}');
//   if (allReservations[user.email]) {
//     const res = allReservations[user.email].find(r => r.id === id);
//     if (res) res.status = 'Cancelled';
//     localStorage.setItem('cafeAromaReservations', JSON.stringify(allReservations));
//   }

//   showToast('Reservation cancelled.');
//   openReservations(); // refresh modal
// }

// function formatResDate(dateStr) {
//   if (!dateStr) return '';
//   const d = new Date(dateStr + 'T00:00:00');
//   return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
// }

// function formatResTime(timeStr) {
//   if (!timeStr) return '';
//   const [h, m] = timeStr.split(':');
//   const hr = parseInt(h);
//   const ampm = hr >= 12 ? 'PM' : 'AM';
//   const hr12 = hr % 12 || 12;
//   return `${hr12}:${m} ${ampm}`;
// }

// // Close reservations modal on overlay click
// document.addEventListener('click', function(e) {
//   const overlay = document.getElementById('reservationsOverlay');
//   if (overlay && e.target === overlay) closeReservations();
// });

function submitReservation() {
  const user = JSON.parse(localStorage.getItem('cafeAromaUser') || 'null');
  console.log("submitReservation - user:", user); // DEBUG

  if (!user) { showToast('Please log in first.'); return; }

  const name   = (document.getElementById('resName')   || {}).value?.trim();
  const phone  = (document.getElementById('resPhone')  || {}).value?.trim();
  const date   = (document.getElementById('resDate')   || {}).value;
  const time   = (document.getElementById('resTime')   || {}).value;
  const guests = (document.getElementById('resGuests') || {}).value;
  const note   = (document.getElementById('resNote')   || {}).value?.trim() || '';

  console.log("Form values:", { name, phone, date, time, guests }); // DEBUG

  if (!name || !phone || !date || !time || !guests) {
    showToast('Please fill in all required fields.');
    return;
  }

  const reservation = {
    id: 'RES-' + Date.now(),
    name, phone, date, time, guests, note,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  const allReservations = JSON.parse(localStorage.getItem('cafeAromaReservations') || '{}');
  if (!allReservations[user.email]) allReservations[user.email] = [];
  allReservations[user.email].unshift(reservation);
  localStorage.setItem('cafeAromaReservations', JSON.stringify(allReservations));

  console.log("Saved reservations:", localStorage.getItem('cafeAromaReservations')); // DEBUG

  const successEl = document.getElementById('reservationSuccess');
  if (successEl) successEl.classList.remove('hidden');

  document.getElementById('resPhone').value  = '';
  document.getElementById('resDate').value   = '';
  document.getElementById('resTime').value   = '';
  document.getElementById('resGuests').value = '';
  document.getElementById('resNote').value   = '';

  showToast('🍽️ Table reserved successfully!');
}

function openReservations() {
  const dd = document.getElementById('profileDropdown');
  if (dd) dd.classList.remove('open');

  const user = JSON.parse(localStorage.getItem('cafeAromaUser') || 'null');
  console.log("openReservations - user:", user); // DEBUG

  const overlay = document.getElementById('reservationsOverlay');
  const content = document.getElementById('reservationsContent');

  console.log("overlay element:", overlay); // DEBUG
  console.log("content element:", content); // DEBUG

  if (!overlay || !content) {
    alert('Reservations modal not found on this page!');
    return;
  }

  const allReservations = JSON.parse(localStorage.getItem('cafeAromaReservations') || '{}');
  const userRes = (user && allReservations[user.email]) ? allReservations[user.email] : [];

  console.log("User reservations:", userRes); // DEBUG

  if (userRes.length === 0) {
    content.innerHTML = '<div class="no-reservations">🗓️ No reservations yet.<br><a href="contact.html" style="color:var(--caramel);font-weight:700;">Reserve a table</a></div>';
  } else {
    content.innerHTML = userRes.map(r => `
      <div class="reservation-card" id="rescard-${r.id}">
        <div class="res-header">
          <span class="res-id">${r.id}</span>
          <span class="res-status ${r.status === 'Cancelled' ? 'cancelled' : ''}">${r.status}</span>
        </div>
        <div class="res-detail">👤 <strong>${r.name}</strong> &nbsp;·&nbsp; 📞 ${r.phone}</div>
        <div class="res-detail">📅 ${formatResDate(r.date)} &nbsp;·&nbsp; ⏰ ${formatResTime(r.time)}</div>
        <div class="res-detail">👥 ${r.guests} Guest${r.guests === '1' ? '' : 's'}</div>
        ${r.note ? `<div class="res-note">📝 ${r.note}</div>` : ''}
        ${r.status !== 'Cancelled' ? `<button class="res-cancel-btn" onclick="cancelReservation('${r.id}')">Cancel Reservation</button>` : ''}
      </div>
    `).join('');
  }

  overlay.style.display = 'flex';
}

function closeReservations() {
  const overlay = document.getElementById('reservationsOverlay');
  if (overlay) overlay.style.display = 'none';
}

function cancelReservation(id) {
  const user = JSON.parse(localStorage.getItem('cafeAromaUser') || 'null');
  if (!user) return;
  if (!confirm('Are you sure you want to cancel this reservation?')) return;

  const allReservations = JSON.parse(localStorage.getItem('cafeAromaReservations') || '{}');
  if (allReservations[user.email]) {
    const res = allReservations[user.email].find(r => r.id === id);
    if (res) res.status = 'Cancelled';
    localStorage.setItem('cafeAromaReservations', JSON.stringify(allReservations));
  }
  showToast('Reservation cancelled.');
  openReservations();
}

function formatResDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function formatResTime(timeStr) {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':');
  const hr = parseInt(h);
  const ampm = hr >= 12 ? 'PM' : 'AM';
  const hr12 = hr % 12 || 12;
  return `${hr12}:${m} ${ampm}`;
}

document.addEventListener('click', function(e) {
  const overlay = document.getElementById('reservationsOverlay');
  if (overlay && e.target === overlay) closeReservations();
});