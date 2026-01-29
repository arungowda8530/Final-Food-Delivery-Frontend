// ===== FOODIEEXPRESS - COMPLETE JAVASCRIPT =====

// ===== RESTAURANT DATA =====
const restaurantsData = [
    {
        id: 1,
        name: "Spice Paradise",
        cuisines: ["North Indian", "Mughlai", "Tandoor"],
        rating: 4.5,
        deliveryTime: 35,
        priceRange: "₹300 for two",
        offer: "20% OFF",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop",
        tags: ["north-indian", "mughlai"],
        menu: {
            "Starters": [
                { id: 101, name: "Paneer Tikka", description: "Soft paneer cubes marinated in spicy yogurt and grilled to perfection", price: 269, veg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&h=200&fit=crop" },
                { id: 102, name: "Chicken Seekh Kebab", description: "Minced chicken mixed with aromatic spices, grilled on skewers", price: 299, veg: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop" },
                { id: 103, name: "Hara Bhara Kebab", description: "Spinach and peas patties flavored with mint and spices", price: 199, veg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop" }
            ],
            "Main Course": [
                { id: 104, name: "Butter Chicken", description: "Tender chicken in rich, creamy tomato-based curry", price: 349, veg: false, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=200&fit=crop" },
                { id: 105, name: "Dal Makhani", description: "Black lentils slow-cooked with butter and cream", price: 249, veg: true, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=200&fit=crop" },
                { id: 106, name: "Paneer Butter Masala", description: "Cottage cheese in smooth, buttery tomato gravy", price: 279, veg: true, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop" }
            ],
            "Breads": [
                { id: 107, name: "Butter Naan", description: "Soft leavened bread brushed with butter", price: 49, veg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop" },
                { id: 108, name: "Garlic Naan", description: "Naan topped with garlic and coriander", price: 59, veg: true, image: "https://images.unsplash.com/photo-1584736286279-6ae90309ad3c?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 109, name: "Mango Lassi", description: "Sweet yogurt drink blended with mango pulp", price: 99, veg: true, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=200&h=200&fit=crop" },
                { id: 110, name: "Masala Chaas", description: "Spiced buttermilk with cumin and mint", price: 59, veg: true, image: "https://images.unsplash.com/photo-1587049016823-d6fa2b06152e?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 2,
        name: "Pizza Palace",
        cuisines: ["Italian", "Pizza", "Pasta"],
        rating: 4.3,
        deliveryTime: 30,
        priceRange: "₹400 for two",
        offer: "BUY 1 GET 1",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=400&fit=crop",
        tags: ["italian", "pizza"],
        menu: {
            "Pizzas": [
                { id: 201, name: "Margherita Pizza", description: "Classic pizza with fresh tomatoes, mozzarella, and basil", price: 299, veg: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop" },
                { id: 202, name: "Pepperoni Feast", description: "Loaded with spicy pepperoni and extra cheese", price: 399, veg: false, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop" },
                { id: 203, name: "Veggie Supreme", description: "Bell peppers, olives, mushrooms, and onions", price: 349, veg: true, image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=200&h=200&fit=crop" },
                { id: 204, name: "BBQ Chicken", description: "Grilled chicken with tangy BBQ sauce and jalapeños", price: 449, veg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop" }
            ],
            "Pasta": [
                { id: 205, name: "Spaghetti Carbonara", description: "Creamy pasta with bacon and parmesan", price: 299, veg: false, image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&h=200&fit=crop" },
                { id: 206, name: "Penne Arrabbiata", description: "Spicy tomato sauce with garlic and red chili", price: 249, veg: true, image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 207, name: "Garlic Bread", description: "Crispy bread with garlic butter and herbs", price: 129, veg: true, image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=200&h=200&fit=crop" },
                { id: 208, name: "Cheesy Fries", description: "Golden fries loaded with melted cheese", price: 149, veg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 209, name: "Coca Cola", description: "Chilled refreshing cola", price: 59, veg: true, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200&h=200&fit=crop" },
                { id: 210, name: "Lemonade", description: "Fresh squeezed lemon with mint", price: 79, veg: true, image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 3,
        name: "Dragon Wok",
        cuisines: ["Chinese", "Thai", "Asian"],
        rating: 4.2,
        deliveryTime: 40,
        priceRange: "₹350 for two",
        offer: "15% OFF",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1200&h=400&fit=crop",
        tags: ["chinese", "asian"],
        menu: {
            "Starters": [
                { id: 301, name: "Spring Rolls", description: "Crispy rolls filled with vegetables", price: 149, veg: true, image: "https://images.unsplash.com/photo-1548507200-e9e0e1e80f1f?w=200&h=200&fit=crop" },
                { id: 302, name: "Chicken Momos", description: "Steamed dumplings with minced chicken", price: 179, veg: false, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=200&h=200&fit=crop" },
                { id: 303, name: "Manchurian Dry", description: "Crispy vegetable balls in spicy sauce", price: 199, veg: true, image: "https://images.unsplash.com/photo-1645696301019-35adcc18fc2b?w=200&h=200&fit=crop" }
            ],
            "Noodles & Rice": [
                { id: 304, name: "Hakka Noodles", description: "Stir-fried noodles with vegetables", price: 199, veg: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" },
                { id: 305, name: "Chicken Fried Rice", description: "Wok-tossed rice with egg and chicken", price: 229, veg: false, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop" },
                { id: 306, name: "Schezwan Fried Rice", description: "Spicy rice with schezwan sauce", price: 219, veg: true, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop" }
            ],
            "Main Course": [
                { id: 307, name: "Chilli Chicken", description: "Crispy chicken in spicy chilli sauce", price: 279, veg: false, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200&h=200&fit=crop" },
                { id: 308, name: "Kung Pao Paneer", description: "Paneer with peanuts in kung pao sauce", price: 249, veg: true, image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200&h=200&fit=crop" }
            ],
            "Soups": [
                { id: 309, name: "Hot & Sour Soup", description: "Tangy and spicy clear soup", price: 129, veg: true, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&h=200&fit=crop" },
                { id: 310, name: "Manchow Soup", description: "Thick vegetable soup with crispy noodles", price: 139, veg: true, image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 4,
        name: "Burger Barn",
        cuisines: ["American", "Burgers", "Fast Food"],
        rating: 4.4,
        deliveryTime: 25,
        priceRange: "₹250 for two",
        offer: "FREE FRIES",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&h=400&fit=crop",
        tags: ["american", "burger", "fast-food"],
        menu: {
            "Burgers": [
                { id: 401, name: "Classic Cheeseburger", description: "Juicy beef patty with melted cheddar cheese", price: 199, veg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop" },
                { id: 402, name: "Veggie Delight", description: "Crispy vegetable patty with fresh toppings", price: 149, veg: true, image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=200&h=200&fit=crop" },
                { id: 403, name: "Double Bacon Burger", description: "Two beef patties with crispy bacon", price: 299, veg: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=200&h=200&fit=crop" },
                { id: 404, name: "Spicy Chicken Burger", description: "Crispy fried chicken with spicy mayo", price: 179, veg: false, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 405, name: "French Fries", description: "Golden crispy potato fries", price: 99, veg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop" },
                { id: 406, name: "Onion Rings", description: "Crispy battered onion rings", price: 129, veg: true, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=200&h=200&fit=crop" },
                { id: 407, name: "Chicken Wings", description: "Spicy buffalo wings with ranch dip", price: 199, veg: false, image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=200&h=200&fit=crop" }
            ],
            "Shakes": [
                { id: 408, name: "Chocolate Shake", description: "Rich and creamy chocolate milkshake", price: 129, veg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&h=200&fit=crop" },
                { id: 409, name: "Oreo Shake", description: "Creamy shake blended with Oreo cookies", price: 149, veg: true, image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 5,
        name: "Dosa Darbar",
        cuisines: ["South Indian", "Dosa", "Idli"],
        rating: 4.6,
        deliveryTime: 30,
        priceRange: "₹200 for two",
        offer: "30% OFF",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=1200&h=400&fit=crop",
        tags: ["south-indian", "dosa"],
        menu: {
            "Dosas": [
                { id: 501, name: "Masala Dosa", description: "Crispy dosa filled with spiced potato masala", price: 99, veg: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=200&h=200&fit=crop" },
                { id: 502, name: "Mysore Masala Dosa", description: "Spicy red chutney spread dosa with filling", price: 119, veg: true, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&h=200&fit=crop" },
                { id: 503, name: "Rava Dosa", description: "Crispy semolina dosa with onions", price: 109, veg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop" },
                { id: 504, name: "Ghee Roast", description: "Thin crispy dosa roasted in pure ghee", price: 129, veg: true, image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=200&h=200&fit=crop" }
            ],
            "Idli & Vada": [
                { id: 505, name: "Idli Sambar", description: "Soft steamed rice cakes with sambar", price: 69, veg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop" },
                { id: 506, name: "Medu Vada", description: "Crispy lentil donuts with sambar and chutney", price: 79, veg: true, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&h=200&fit=crop" }
            ],
            "Uttapam": [
                { id: 507, name: "Onion Uttapam", description: "Thick pancake topped with onions", price: 89, veg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=200&h=200&fit=crop" },
                { id: 508, name: "Mixed Veg Uttapam", description: "Topped with tomatoes, onions, and capsicum", price: 99, veg: true, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 509, name: "Filter Coffee", description: "Traditional South Indian filter coffee", price: 49, veg: true, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=200&fit=crop" },
                { id: 510, name: "Rasam", description: "Tangy and spicy pepper soup", price: 39, veg: true, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 6,
        name: "Sushi Sensation",
        cuisines: ["Japanese", "Sushi", "Asian"],
        rating: 4.7,
        deliveryTime: 45,
        priceRange: "₹600 for two",
        offer: "FREE SOUP",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=1200&h=400&fit=crop",
        tags: ["japanese", "sushi", "asian"],
        menu: {
            "Sushi Rolls": [
                { id: 601, name: "California Roll", description: "Crab, avocado, and cucumber roll", price: 349, veg: false, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop" },
                { id: 602, name: "Salmon Nigiri", description: "Fresh salmon over sushi rice", price: 399, veg: false, image: "https://images.unsplash.com/photo-1563612116625-3012372fccce?w=200&h=200&fit=crop" },
                { id: 603, name: "Veggie Roll", description: "Cucumber, avocado, and carrots", price: 249, veg: true, image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=200&h=200&fit=crop" },
                { id: 604, name: "Dragon Roll", description: "Eel, crab, cucumber topped with avocado", price: 499, veg: false, image: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=200&h=200&fit=crop" }
            ],
            "Ramen": [
                { id: 605, name: "Tonkotsu Ramen", description: "Creamy pork bone broth with noodles", price: 399, veg: false, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" },
                { id: 606, name: "Miso Ramen", description: "Miso-based soup with tofu and vegetables", price: 349, veg: true, image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=200&h=200&fit=crop" }
            ],
            "Appetizers": [
                { id: 607, name: "Edamame", description: "Steamed soybeans with sea salt", price: 149, veg: true, image: "https://images.unsplash.com/photo-1564894809611-1742fc40ed80?w=200&h=200&fit=crop" },
                { id: 608, name: "Gyoza", description: "Pan-fried pork dumplings", price: 199, veg: false, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 609, name: "Green Tea", description: "Traditional Japanese green tea", price: 99, veg: true, image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=200&h=200&fit=crop" },
                { id: 610, name: "Sake", description: "Premium Japanese rice wine", price: 299, veg: true, image: "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 7,
        name: "Taco Town",
        cuisines: ["Mexican", "Tacos", "Burritos"],
        rating: 4.1,
        deliveryTime: 35,
        priceRange: "₹350 for two",
        offer: "COMBO DEAL",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=1200&h=400&fit=crop",
        tags: ["mexican", "tacos"],
        menu: {
            "Tacos": [
                { id: 701, name: "Chicken Tacos", description: "Grilled chicken with fresh salsa and cheese", price: 199, veg: false, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=200&h=200&fit=crop" },
                { id: 702, name: "Veggie Tacos", description: "Grilled vegetables with beans and cheese", price: 169, veg: true, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop" },
                { id: 703, name: "Beef Tacos", description: "Seasoned ground beef with all toppings", price: 229, veg: false, image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=200&h=200&fit=crop" }
            ],
            "Burritos": [
                { id: 704, name: "Chicken Burrito", description: "Large flour tortilla stuffed with chicken, rice, and beans", price: 279, veg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&h=200&fit=crop" },
                { id: 705, name: "Bean Burrito", description: "Refried beans, cheese, and salsa wrapped in tortilla", price: 219, veg: true, image: "https://images.unsplash.com/photo-1584208632869-05fa2b2a5934?w=200&h=200&fit=crop" }
            ],
            "Nachos": [
                { id: 706, name: "Loaded Nachos", description: "Crispy tortilla chips with cheese, jalapeños, and salsa", price: 249, veg: true, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=200&h=200&fit=crop" },
                { id: 707, name: "Chicken Nachos", description: "Nachos topped with grilled chicken", price: 299, veg: false, image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 708, name: "Margarita Mocktail", description: "Lime and orange refresher", price: 129, veg: true, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&h=200&fit=crop" },
                { id: 709, name: "Horchata", description: "Sweet rice milk with cinnamon", price: 99, veg: true, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 8,
        name: "Kebab Kingdom",
        cuisines: ["Mughlai", "Kebabs", "Grills"],
        rating: 4.3,
        deliveryTime: 40,
        priceRange: "₹400 for two",
        offer: "25% OFF",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=400&fit=crop",
        tags: ["mughlai", "kebabs"],
        menu: {
            "Kebabs": [
                { id: 801, name: "Mutton Seekh Kebab", description: "Succulent minced mutton grilled on skewers", price: 349, veg: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop" },
                { id: 802, name: "Chicken Malai Kebab", description: "Creamy, tender chicken chunks", price: 299, veg: false, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=200&h=200&fit=crop" },
                { id: 803, name: "Paneer Reshmi Kebab", description: "Soft paneer in creamy marinade", price: 249, veg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&h=200&fit=crop" },
                { id: 804, name: "Galouti Kebab", description: "Melt-in-mouth minced meat patties", price: 399, veg: false, image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?w=200&h=200&fit=crop" }
            ],
            "Curries": [
                { id: 805, name: "Mutton Rogan Josh", description: "Kashmiri style mutton curry", price: 449, veg: false, image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=200&h=200&fit=crop" },
                { id: 806, name: "Shahi Paneer", description: "Rich and creamy paneer curry", price: 279, veg: true, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop" }
            ],
            "Rice": [
                { id: 807, name: "Chicken Pulao", description: "Fragrant rice cooked with chicken", price: 249, veg: false, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=200&h=200&fit=crop" },
                { id: 808, name: "Jeera Rice", description: "Cumin flavored basmati rice", price: 129, veg: true, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=200&h=200&fit=crop" }
            ],
            "Breads": [
                { id: 809, name: "Sheermal", description: "Sweet saffron flavored bread", price: 69, veg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop" },
                { id: 810, name: "Roomali Roti", description: "Paper-thin handkerchief bread", price: 49, veg: true, image: "https://images.unsplash.com/photo-1584736286279-6ae90309ad3c?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 9,
        name: "Sweet Delights",
        cuisines: ["Desserts", "Ice Cream", "Cakes"],
        rating: 4.5,
        deliveryTime: 25,
        priceRange: "₹250 for two",
        offer: "FREE DELIVERY",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=1200&h=400&fit=crop",
        tags: ["desserts", "ice-cream"],
        menu: {
            "Ice Creams": [
                { id: 901, name: "Belgian Chocolate", description: "Rich Belgian chocolate ice cream", price: 149, veg: true, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop" },
                { id: 902, name: "Strawberry Sundae", description: "Strawberry ice cream with toppings", price: 179, veg: true, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&h=200&fit=crop" },
                { id: 903, name: "Mango Sorbet", description: "Refreshing mango fruit sorbet", price: 129, veg: true, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=200&h=200&fit=crop" }
            ],
            "Cakes": [
                { id: 904, name: "Chocolate Truffle", description: "Decadent chocolate cake slice", price: 199, veg: true, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop" },
                { id: 905, name: "Red Velvet", description: "Classic red velvet with cream cheese", price: 219, veg: true, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=200&h=200&fit=crop" },
                { id: 906, name: "Cheesecake", description: "Creamy New York style cheesecake", price: 249, veg: true, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200&h=200&fit=crop" }
            ],
            "Indian Sweets": [
                { id: 907, name: "Gulab Jamun", description: "Deep-fried dumplings in sugar syrup", price: 99, veg: true, image: "https://images.unsplash.com/photo-1666190094755-f5d3e5c5d8a8?w=200&h=200&fit=crop" },
                { id: 908, name: "Rasmalai", description: "Cottage cheese patties in sweet milk", price: 129, veg: true, image: "https://images.unsplash.com/photo-1645057373872-8dd8b8b7c0cc?w=200&h=200&fit=crop" },
                { id: 909, name: "Jalebi", description: "Crispy sweet spirals soaked in syrup", price: 79, veg: true, image: "https://images.unsplash.com/photo-1666190094712-b5d78ec3fee5?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 910, name: "Cold Coffee", description: "Iced coffee blended with ice cream", price: 129, veg: true, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=200&h=200&fit=crop" },
                { id: 911, name: "Thick Shake", description: "Creamy milkshake of your choice", price: 149, veg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 10,
        name: "Biryani House",
        cuisines: ["Hyderabadi", "Biryani", "Mughlai"],
        rating: 4.8,
        deliveryTime: 45,
        priceRange: "₹350 for two",
        offer: "₹50 OFF",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
        banner: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=1200&h=400&fit=crop",
        tags: ["hyderabadi", "biryani", "mughlai"],
        menu: {
            "Biryanis": [
                { id: 1001, name: "Hyderabadi Chicken Biryani", description: "Aromatic basmati rice with spiced chicken", price: 299, veg: false, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&h=200&fit=crop" },
                { id: 1002, name: "Mutton Dum Biryani", description: "Slow-cooked mutton with fragrant rice", price: 399, veg: false, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=200&h=200&fit=crop" },
                { id: 1003, name: "Veg Hyderabadi Biryani", description: "Mixed vegetables in aromatic rice", price: 229, veg: true, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&h=200&fit=crop" },
                { id: 1004, name: "Egg Biryani", description: "Biryani layered with boiled eggs", price: 249, veg: false, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=200&h=200&fit=crop" }
            ],
            "Starters": [
                { id: 1005, name: "Chicken 65", description: "Spicy deep-fried chicken", price: 229, veg: false, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=200&h=200&fit=crop" },
                { id: 1006, name: "Apollo Fish", description: "Crispy fish with tangy masala", price: 279, veg: false, image: "https://images.unsplash.com/photo-1626645738196-c2a72c7bc828?w=200&h=200&fit=crop" }
            ],
            "Accompaniments": [
                { id: 1007, name: "Mirchi Ka Salan", description: "Green chillies in peanut-sesame gravy", price: 129, veg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&h=200&fit=crop" },
                { id: 1008, name: "Raita", description: "Cooling yogurt with cucumber", price: 59, veg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 1009, name: "Khubani Ka Meetha", description: "Apricot dessert with cream", price: 149, veg: true, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200&h=200&fit=crop" },
                { id: 1010, name: "Phirni", description: "Creamy rice pudding", price: 99, veg: true, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop" }
            ]
        }
    }
];

// ===== CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem('foodieCart')) || [];

function saveCart() {
    localStorage.setItem('foodieCart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(item, restaurantName) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1,
            restaurantName: restaurantName
        });
    }

    saveCart();
    showToast(`${item.name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    showToast('Item removed from cart', 'success');
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart();
        }
    }
}

function getItemQuantity(itemId) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    return item ? item.quantity : 0;
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// ===== UI UPDATES =====
function updateCartUI() {
    // Update cart count
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        const count = getCartCount();
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });

    // Update cart items
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <div class="cart-empty-icon">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p>Add some delicious food to get started!</p>
                </div>
            `;
            if (cartFooter) cartFooter.style.display = 'none';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-restaurant">${item.restaurantName}</p>
                        <div class="cart-item-bottom">
                            <span class="cart-item-price">₹${item.price * item.quantity}</span>
                            <div class="cart-item-quantity">
                                <button onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
                </div>
            `).join('');

            if (cartFooter) {
                cartFooter.style.display = 'block';
                const subtotal = getCartTotal();
                const deliveryFee = 40;
                const tax = Math.round(subtotal * 0.05);
                const total = subtotal + deliveryFee + tax;

                document.getElementById('cartSubtotal').textContent = `₹${subtotal}`;
                document.getElementById('cartTax').textContent = `₹${tax}`;
                document.getElementById('cartTotal').textContent = `₹${total}`;
            }
        }
    }

    // Update add to cart buttons on the page
    updateAddToCartButtons();
}

function updateAddToCartButtons() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        const itemId = parseInt(btn.dataset.itemId);
        const quantity = getItemQuantity(itemId);

        if (quantity > 0) {
            btn.classList.add('added');
            btn.innerHTML = `✓ Added (${quantity})`;
        } else {
            btn.classList.remove('added');
            btn.innerHTML = 'ADD +';
        }
    });
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : '!'}</span> ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ===== CART SIDEBAR =====
function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// ===== RENDER FUNCTIONS =====
function renderRestaurantCard(restaurant, isFeatured = false) {
    return `
        <div class="restaurant-card${isFeatured ? '' : '-large'}" onclick="window.location.href='restaurant-detail.html?id=${restaurant.id}'">
            <div class="restaurant-image-wrapper">
                <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image">
                <span class="restaurant-offer">${restaurant.offer}</span>
            </div>
            <div class="restaurant-info">
                <div class="restaurant-header">
                    <h3 class="restaurant-name">${restaurant.name}</h3>
                    <span class="restaurant-rating">⭐ ${restaurant.rating}</span>
                </div>
                <p class="restaurant-cuisines">${restaurant.cuisines.join(', ')}</p>
                <div class="restaurant-meta">
                    <span class="restaurant-meta-item">🕐 <span>${restaurant.deliveryTime} mins</span></span>
                    <span class="restaurant-meta-item">💰 <span>${restaurant.priceRange}</span></span>
                </div>
            </div>
        </div>
    `;
}

function renderFeaturedRestaurants() {
    const container = document.getElementById('featuredRestaurants');
    if (!container) return;

    // Show top 4 restaurants
    const featured = restaurantsData.slice(0, 4);
    container.innerHTML = featured.map(r => renderRestaurantCard(r, true)).join('');
}

function renderRestaurantsList(restaurants = restaurantsData) {
    const container = document.getElementById('restaurantsList');
    if (!container) return;

    if (restaurants.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <h3>No restaurants found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }

    container.innerHTML = restaurants.map(r => renderRestaurantCard(r, false)).join('');
}

function renderRestaurantDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = parseInt(urlParams.get('id'));
    const restaurant = restaurantsData.find(r => r.id === restaurantId);

    if (!restaurant) {
        window.location.href = 'restaurants.html';
        return;
    }

    // Update page title
    document.title = `${restaurant.name} - FoodieExpress`;

    // Update banner
    const banner = document.getElementById('restaurantBanner');
    if (banner) {
        banner.style.backgroundImage = `url(${restaurant.banner})`;
    }

    // Update restaurant info
    document.getElementById('restaurantName').textContent = restaurant.name;
    document.getElementById('restaurantCuisines').textContent = restaurant.cuisines.join(' • ');

    const metaContainer = document.getElementById('restaurantMeta');
    if (metaContainer) {
        metaContainer.innerHTML = `
            <span>⭐ ${restaurant.rating} Rating</span>
            <span>🕐 ${restaurant.deliveryTime} mins</span>
            <span>💰 ${restaurant.priceRange}</span>
            <span>🏷️ ${restaurant.offer}</span>
        `;
    }

    // Render menu
    const menuContainer = document.getElementById('menuContainer');
    if (menuContainer && restaurant.menu) {
        let menuHTML = '';

        for (const [category, items] of Object.entries(restaurant.menu)) {
            menuHTML += `
                <div class="menu-category">
                    <h2 class="menu-category-title">🍽️ ${category}</h2>
                    <div class="menu-items">
                        ${items.map(item => renderMenuItem(item, restaurant.name)).join('')}
                    </div>
                </div>
            `;
        }

        menuContainer.innerHTML = menuHTML;
    }
}

function renderMenuItem(item, restaurantName) {
    const quantity = getItemQuantity(item.id);

    return `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-info">
                <div class="menu-item-header">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <div class="menu-item-type">
                        ${item.veg ? '<span class="veg-icon"></span>' : '<span class="non-veg-icon"></span>'}
                    </div>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">₹${item.price}</span>
                    ${quantity > 0 ? `
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span class="quantity-value">${quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    ` : `
                        <button class="add-to-cart-btn" data-item-id="${item.id}" onclick="event.stopPropagation(); handleAddToCart(${item.id}, '${restaurantName}')">
                            ADD +
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

function handleAddToCart(itemId, restaurantName) {
    // Find the item in all restaurants
    let foundItem = null;

    for (const restaurant of restaurantsData) {
        for (const category of Object.values(restaurant.menu)) {
            const item = category.find(i => i.id === itemId);
            if (item) {
                foundItem = item;
                break;
            }
        }
        if (foundItem) break;
    }

    if (foundItem) {
        addToCart(foundItem, restaurantName);
        // Re-render the restaurant detail page to update buttons
        if (window.location.pathname.includes('restaurant-detail')) {
            renderRestaurantDetail();
        }
    }
}

// ===== FILTER FUNCTIONALITY =====
function applyFilters() {
    const selectedCuisines = Array.from(document.querySelectorAll('input[name="cuisine"]:checked')).map(cb => cb.value);
    const selectedRating = parseFloat(document.querySelector('input[name="rating"]:checked')?.value || 0);
    const selectedTime = parseInt(document.querySelector('input[name="time"]:checked')?.value || 999);
    const searchQuery = document.getElementById('searchInput')?.value.toLowerCase() || '';

    let filtered = restaurantsData.filter(restaurant => {
        // Cuisine filter
        if (selectedCuisines.length > 0 && !selectedCuisines.some(c => restaurant.tags.includes(c))) {
            return false;
        }

        // Rating filter
        if (restaurant.rating < selectedRating) {
            return false;
        }

        // Time filter
        if (restaurant.deliveryTime > selectedTime) {
            return false;
        }

        // Search filter
        if (searchQuery) {
            const matchesName = restaurant.name.toLowerCase().includes(searchQuery);
            const matchesCuisine = restaurant.cuisines.some(c => c.toLowerCase().includes(searchQuery));
            if (!matchesName && !matchesCuisine) {
                return false;
            }
        }

        return true;
    });

    renderRestaurantsList(filtered);
}

function clearFilters() {
    document.querySelectorAll('input[name="cuisine"]').forEach(cb => cb.checked = false);
    document.querySelector('input[name="rating"][value="0"]').checked = true;
    document.querySelector('input[name="time"][value="999"]').checked = true;
    document.getElementById('searchInput').value = '';
    renderRestaurantsList();
}

// ===== HEADER SCROLL EFFECT =====
function handleScroll() {
    const header = document.getElementById('header');
    const scrollTop = document.getElementById('scrollTop');

    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            // Only remove if on homepage
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/Day25/')) {
                header.classList.remove('scrolled');
            }
        }
    }

    if (scrollTop) {
        if (window.scrollY > 500) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {
    // Initialize cart UI
    updateCartUI();

    // Cart icon click
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.addEventListener('click', openCart);
    }

    // Close cart
    const closeCartBtn = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCart);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function () {
            if (cart.length > 0) {
                showToast('Order placed successfully! 🎉', 'success');
                cart = [];
                saveCart();
                closeCart();
            }
        });
    }

    // Scroll to top
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Handle scroll
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    // Page-specific initialization
    const currentPage = window.location.pathname;

    if (currentPage.includes('index.html') || currentPage === '/' || currentPage.endsWith('/Day25/')) {
        // Homepage
        renderFeaturedRestaurants();
    } else if (currentPage.includes('restaurants.html')) {
        // Restaurants page
        renderRestaurantsList();

        // Filter event listeners
        document.querySelectorAll('input[name="cuisine"], input[name="rating"], input[name="time"]').forEach(input => {
            input.addEventListener('change', applyFilters);
        });

        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', applyFilters);
        }

        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', applyFilters);
        }

        const clearFiltersBtn = document.getElementById('clearFilters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', clearFilters);
        }

        // Check for cuisine query param
        const urlParams = new URLSearchParams(window.location.search);
        const cuisineParam = urlParams.get('cuisine');
        if (cuisineParam) {
            const cuisineCheckbox = document.querySelector(`input[name="cuisine"][value="${cuisineParam.toLowerCase()}"]`);
            if (cuisineCheckbox) {
                cuisineCheckbox.checked = true;
                applyFilters();
            }
        }
    } else if (currentPage.includes('restaurant-detail.html')) {
        // Restaurant detail page
        renderRestaurantDetail();
    }
});

// Make functions globally available
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.handleAddToCart = handleAddToCart;
