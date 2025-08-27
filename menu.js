// Restaurant Menu Data - Indian Cuisine Focus

const menuData = {
    indian: {
        name: "Indian Cuisine",
        items: [
            {
                name: "Butter Chicken",
                description: "Tender chicken in rich tomato-based creamy sauce with aromatic spices",
                price: 350,
                image: "https://www.mysavoryadventures.com/wp-content/uploads/2023/04/restaurant-style-butter-chicken-768x1024.jpg"
            },
            {
                name: "Palak Paneer",
                description: "Fresh cottage cheese cooked in spiced spinach gravy",
                price: 280,
                image: "https://www.chefkunalkapur.com/wp-content/uploads/2021/03/palak-paneer-scaled.jpeg?v=1619494870"
            },
            {
                name: "Biryani (Chicken)",
                description: "Fragrant basmati rice layered with spiced chicken and herbs",
                price: 420,
                image: "https://plus.unsplash.com/premium_photo-1694141251673-1758913ade48?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D"
            },
            {
                name: "Dal Tadka",
                description: "Yellow lentils tempered with cumin, mustard seeds, and curry leaves",
                price: 220,
                image: "https://i0.wp.com/www.spiceandcolour.com/wp-content/uploads/2021/05/DSC_0257_editado.jpg?fit=1140%2C760&ssl=1"
            },
            {
                name: "Tandoori Chicken",
                description: "Marinated chicken grilled in traditional tandoor oven",
                price: 450,
                image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=200&fit=crop"
            },
            {
                name: "Masala Dosa",
                description: "Crispy rice and lentil crepe filled with spiced potato curry",
                price: 180,
                image: "https://vismaifood.com/storage/app/uploads/public/8b4/19e/427/thumb__1200_0_0_0_auto.jpg"
            }
        ]
    },
    punjabi: {
        name: "Punjabi Specialties",
        items: [
            {
                name: "Amritsari Kulcha",
                description: "Stuffed bread with spiced potatoes served with chole and pickles",
                price: 250,
                image: "https://images.news18.com/ibnlive/uploads/2023/05/amritsari-kulcha.jpg"
            },
            {
                name: "Sarson Ka Saag with Makki Roti",
                description: "Traditional mustard greens curry with corn flour flatbread",
                price: 320,
                image: "https://c.ndtvimg.com/2022-07/g2rnr1u_saag_120x90_08_July_22.png"
            },
            {
                name: "Chole Bhature",
                description: "Spicy chickpea curry with deep-fried fluffy bread",
                price: 280,
                image: "https://images.hindi.news18.com/ibnkhabar/uploads/2021/06/chole-bhature.jpg"
            },
            {
                name: "Rajma Chawal",
                description: "Kidney bean curry served with steamed basmati rice",
                price: 260,
                image: "https://www.secondrecipe.com/wp-content/uploads/2017/08/rajma-chawal-1-500x375.jpg"
            },
            {
                name: "Punjabi Thali",
                description: "Complete meal with dal, sabzi, roti, rice, pickle, and sweet",
                price: 450,
                image: "https://b.zmtcdn.com/data/pictures/5/18808035/c9677661058854b4d41bfab5dbddd6ac.jpg"
            },
            {
                name: "Lassi (Sweet/Salted)",
                description: "Traditional yogurt-based drink, available sweet or salted",
                price: 120,
                image: "https://img.freepik.com/premium-photo/indian-sweet-lassi-made-up-milk-curd-sugar-salt-mixed-with-ice-cubes-served-jumbo-steel-glass-prepared-traditional-earthen-pot_466689-68998.jpg"
            }
        ]
    },
    chinese: {
        name: "Chinese Cuisine",
        items: [
            {
                name: "Hakka Noodles",
                description: "Stir-fried noodles with vegetables and Indo-Chinese spices",
                price: 220,
                image: "https://www.ohmyveg.co.uk/wp-content/uploads/2024/08/hakka-noodles.jpg"
            },
            {
                name: "Gobi Manchurian",
                description: "Crispy cauliflower florets in spicy Manchurian sauce",
                price: 250,
                image: "https://www.licious.in/blog/wp-content/uploads/2021/09/shutterstock_1650877375-750x750.jpg"
            },
            {
                name: "Fried Rice",
                description: "Wok-tossed rice with vegetables, and soy sauce",
                price: 280,
                image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop"
            },
            {
                name: "Veg Manchow Soup",
                description: "Soup with vegetables and noodles",
                price: 320,
                image: "https://asthaskitchendilse.wordpress.com/wp-content/uploads/2022/02/wp-1643806181558.jpg?w=740"
            },
            {
                name: "Chilli Paneer",
                description: "Cottage cheese cubes in spicy Indo-Chinese sauce",
                price: 290,
                image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/chilli_paneer.webp?updatedAt=1727161410434"
            },
            {
                name: "Schezwan Fried Rice",
                description: "Spicy fried rice with Schezwan sauce and mixed vegetables",
                price: 260,
                image: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/02/schezwan-fried-rice-recipe-3.jpg"
            }
        ]
    },
    gujarati: {
        name: "Gujarati Delicacies",
        items: [
            {
                name: "Gujarati Thali",
                description: "Traditional unlimited thali with dal, sabzi, kadhi, rice, roti, and sweets",
                price: 380,
                image: "https://t3.ftcdn.net/jpg/12/13/10/92/360_F_1213109270_m5jD4GpwZoHd2vtfM9gSpbm6ITnHzvFh.jpg"
            },
            {
                name: "Dhokla",
                description: "Steamed savory cake made from fermented rice and chickpea batter",
                price: 150,
                image: "https://images.aws.nestle.recipes/original/00df819a83753f67b270520205ee93ad_khaman_dhokla_recipe.jpeg"
            },
            {
                name: "Khandvi",
                description: "Thin rolls made from gram flour and buttermilk, tempered with mustard seeds",
                price: 180,
                image: "https://www.chefkunalkapur.com/wp-content/uploads/2021/03/Khandvi-1-scaled-e1619919601985-1300x867.jpg?v=1619919391"
            },
            {
                name: "Undhiyu",
                description: "Mixed vegetable curry with stuffed baby eggplants and spices",
                price: 320,
                image: "https://pistachiodoughnut.com/wp-content/uploads/2021/01/IMG_3429_jpg-500x500.jpg"
            },
            {
                name: "Gujarati Kadhi",
                description: "Sweet and tangy yogurt curry with ginger-chili paste",
                price: 200,
                image: "https://ranveerbrar.com/wp-content/uploads/2021/02/Gujarati-Kadhi.png"
            },
            {
                name: "Fafda Jalebi",
                description: "Crispy gram flour strips served with sweet spiral jalebi",
                price: 220,
                image: "https://www.purshottam.in/storage/blog/Blog%20(1).jpg"
            }
        ]
    },
    beverages: {
        name: "Beverages & Refreshments",
        items: [
            {
                name: "Fresh Orange Juice",
                description: "Freshly squeezed orange juice with pulp",
                price: 80,
                image: "https://static.toiimg.com/thumb/msid-68562297,width-1280,height-720,resizemode-4/68562297.jpg"
            },
            {
                name: "Sweet Lime Water",
                description: "Fresh sweet lime juice with mint and black salt",
                price: 70,
                image: "https://gunjanchopra.com/content/images/2022/08/FI-2.jpg"
            },
            {
                name: "Watermelon Juice",
                description: "Fresh watermelon juice with a hint of lemon",
                price: 75,
                image: "https://www.rebootwithjoe.com/wp-content/uploads/2012/05/watermelon-pineapple-juice.jpg"
            },
            {
                name: "Pomegranate Juice",
                description: "Fresh pomegranate juice rich in antioxidants",
                price: 120,
                image: "https://www.healthdigest.com/img/gallery/when-you-drink-pomegranate-juice-every-day-this-is-what-happens/l-intro-1637350355.jpg"
            },
            {
                name: "Virgin Mojito",
                description: "Fresh mint, lime, and soda water with ice",
                price: 150,
                image: "https://staticcookist.akamaized.net/wp-content/uploads/sites/22/2021/07/virgin-mojito.jpeg"
            },
            {
                name: "Blue Lagoon Mocktail",
                description: "Blue curacao syrup with lemon and soda",
                price: 180,
                image: "https://www.foodrepublic.com/img/gallery/what-makes-the-blue-hawaii-different-from-other-drinks-with-a-similar-name/intro-1737386891.jpg"
            },
            {
                name: "Mango Lassi",
                description: "Thick yogurt drink blended with fresh mango pulp",
                price: 130,
                image: "https://media.bluediamond.com/uploads/2023/01/24175942/14_Dairy-Free_Mango_Lassi-2430x1620.jpg"
            },
            {
                name: "Rose Shrikhand Shake",
                description: "Thick shake made with hung curd, rose syrup, and dry fruits",
                price: 160,
                image: "https://img500.exportersindia.com/product_images/bc-500/2024/10/13864921/rose-flavoured-shrikhand-1727949156-7626205.jpeg"
            },
            {
                name: "Chocolate Milkshake",
                description: "Rich chocolate shake with vanilla ice cream",
                price: 140,
                image: "https://cdn.shortpixel.ai/spai/w_995+q_lossless+ret_img+to_webp/recipefairy.com/wp-content/uploads/2019/12/chocolate-milkshake-with-icecream-scaled.jpg"
            },
            {
                name: "Strawberry Shake",
                description: "Fresh strawberry shake with cream and ice cream",
                price: 150,
                image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/strawberry-milkshake-recipe-480x270.jpg"
            }
        ]
    },
    desserts: {
        name: "Indian Sweets & Desserts",
        items: [
            {
                name: "Gulab Jamun",
                description: "Soft milk dumplings in cardamom-flavored sugar syrup",
                price: 120,
                image: "https://theartisticcook.com/wp-content/uploads/2024/10/Gulab-Jamun-with-Milk-Powder.jpg"
            },
            {
                name: "Rasgulla",
                description: "Spongy cottage cheese balls in sugar syrup",
                price: 100,
                image: "https://img.freepik.com/premium-photo/rasgulla-rosogulla-indian-sweet-made-from-khoya-soft-spongy-earthen-bowl-yellow-napkin-brown-background_466689-72029.jpg"
            },
            {
                name: "Kulfi",
                description: "Traditional Indian ice cream with cardamom and pistachios",
                price: 110,
                image: "https://i.ytimg.com/vi/lvQn9VNjqkM/sddefault.jpg"
            },
            {
                name: "Jalebi",
                description: "Crispy spiral-shaped sweet soaked in sugar syrup",
                price: 90,
                image: "https://sinfullyspicy.com/wp-content/uploads/2014/10/1200-by-1200-images-1.jpg"
            }
        ]
    },
    specials: {
        name: "Chef's Special Thalis",
        items: [
            {
                name: "Royal Maharaja Thali",
                description: "Premium thali with paneer makhani, dal makhani, naan, biryani, and dessert",
                price: 650,
                image: "https://m.media-amazon.com/images/I/71Eo-Kx5wwL._UF894,1000_QL80_.jpg",
                featured: true
            },
            {
                name: "South Indian Special",
                description: "Dosa, sambar, coconut chutney, rasam, curd rice, and filter coffee",
                price: 480,
                image: "https://sukhis.com/app/uploads/2022/09/image3-5-900x601-1.jpg",
                featured: true
            },
            {
                name: "Tandoori Platter",
                description: "Mixed tandoori items - chicken, paneer, seekh kebab with naan and salad",
                price: 720,
                image: "https://swadelazeez.com/wp-content/uploads/2024/12/ve-tandoori-platter-1598708639.jpg",
                featured: true
            },
            {
                name: "Jain Special Thali",
                description: "Complete Jain meal without onion, garlic, potato, and root vegetables",
                price: 420,
                image: "https://static.india.com/wp-content/uploads/2024/03/WhatsApp-Image-2024-03-10-at-6.15.08-PM.jpeg?impolicy=Medium_Widthonly&w=350&h=263",
                featured: true
            }
        ]
    }
};

// Make menuData available globally for browser use
window.menuData = menuData;
