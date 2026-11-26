/*
 * WOW Burger 4 Kilo — menu & restaurant data
 * ------------------------------------------
 * Edit this file to update the menu. Nothing else needs to change.
 *
 * Each item:
 *   id           unique, lowercase, no spaces
 *   category     one of the CATEGORIES ids below
 *   name         English name
 *   amharic      Amharic name (optional)
 *   price        number in ETB (exact, shown with 2 decimals)
 *   description  ingredients / description (searchable)
 *   image        file name inside assets/images/food/ (null = branded placeholder until a photo is added)
 *   options      optional: { label, required, choices: [...] }
 *                  required:false -> a "No extra topping"-style default is offered
 *   tagline      optional short line used on the Featured cards
 */
(function () {
  'use strict';

  const RESTAURANT = {
    name: 'WOW Burger 4 Kilo',
    amharicName: 'ዋዉ በርገር',
    location: '4 Kilo, Addis Ababa, Ethiopia',
    address: '2QM6+V2G, Addis Ababa, Ethiopia',
    phoneDisplay: '091 163 4938',
    phoneTel: '+251911634938',
    whatsappNumber: '251911634938', // international format, digits only (wa.me)
    reportedClosing: '10:00 PM',
    reportedRating: '3.4/5 from 118 reviews',
    reportedPriceRange: 'ETB 1–1,500 per person',
    logo: 'assets/images/logo/wow-burger-logo.png',
    storefront: null, // e.g. 'assets/images/storefront/wow-burger-4-kilo-storefront.jpg' once the photo is added,
    heroImage: 'assets/images/food/hero-burger.jpg',
  };

  const CATEGORIES = [
    { id: 'burgers', name: 'Burgers' },
    { id: 'sandwiches', name: 'Sandwiches' },
    { id: 'burger-extras', name: 'Burger Extras' },
    { id: 'wraps', name: 'Wraps' },
    { id: 'fasting-sandwiches', name: 'Fasting Sandwiches' },
    { id: 'pizza-lover', name: 'Pizza Lover' },
  ];

  const MENU = [
    /* ---------------- Burgers ---------------- */
    {
      id: 'wow-special-burger', category: 'burgers',
      name: 'WOW Special Burger', amharic: 'ዋው ስፔሻል በርገር', price: 868.70,
      description: 'Double beef patty, double slice cheese, double slice beef mortadella, fried egg, mayonnaise, tomato, lettuce.',
      tagline: 'Double patty, double cheese, double mortadella and a fried egg.',
      image: 'burger-photo.jpg',
    },
    {
      id: 'wow-double-burger', category: 'burgers',
      name: 'WOW Double Burger', amharic: 'ዋው ደብል በርገር', price: 781.74,
      description: 'Double beef patty, double cheese, mayonnaise, tomato, lettuce.',
      tagline: 'Two beef patties and double cheese, stacked high.',
      image: 'burger-photo.jpg',
    },
    {
      id: 'cheese-burger', category: 'burgers',
      name: 'Cheese Burger', price: 607.83,
      description: 'Beef patty, slice cheese, mayonnaise, tomato, lettuce.',
      tagline: 'Beef patty and sliced cheese. Add mortadella or a fried egg.',
      image: 'burger-photo.jpg',
      options: {
        label: 'Optional topping',
        required: false,
        noneLabel: 'No extra topping',
        choices: ['Slice beef mortadella', 'Fried egg'],
      },
    },
    {
      id: 'beef-burger', category: 'burgers',
      name: 'Beef Burger', price: 520.87,
      description: 'Beef patty, mayonnaise, tomato, lettuce.',
      tagline: 'The classic: beef patty with mayo, tomato and lettuce.',
      image: 'burger-photo.jpg',
    },
    {
      id: 'mini-special-burger', category: 'burgers',
      name: 'Mini Special Burger', amharic: 'ሚኒ ስፔሻል በርገር', price: 694.78,
      description: 'Beef patty, slice cheese, slice beef mortadella, fried egg, mayonnaise, tomato, lettuce.',
      image: 'burger-photo.jpg',
    },
    {
      id: 'mini-burger', category: 'burgers',
      name: 'Mini Burger', amharic: 'ሚኒ በርገር', price: 477.39,
      description: 'Beef patty, mayonnaise, tomato, lettuce.',
      image: 'burger-photo.jpg',
    },
    {
      id: 'chicken-special-burger', category: 'burgers',
      name: 'Chicken Special Burger', amharic: 'ቺክን ስፔሻል በርገር', price: 868.70,
      description: 'Grilled marinated chicken breast, slice cheese, slice beef, fried egg, mayonnaise, tomato, lettuce.',
      tagline: 'Grilled marinated chicken breast with cheese, beef and a fried egg.',
      image: 'burger-photo.jpg',
    },
    {
      id: 'chicken-burger', category: 'burgers',
      name: 'Chicken Burger', amharic: 'ቺክን በርገር', price: 738.26,
      description: 'Grilled marinated chicken breast, mayonnaise, tomato, lettuce.',
      image: 'chicken-burger.jpg',
    },
    {
      id: 'chicken-burger-choice', category: 'burgers',
      name: 'Chicken Burger With a Choice of Slice Cheese / Slice Beef Mortadella / Fried Egg',
      price: 781.74,
      description: 'Chicken burger with your choice of slice cheese, slice beef mortadella or fried egg.',
      image: 'chicken-burger.jpg',
      options: {
        label: 'Choose one',
        required: true,
        choices: ['Slice cheese', 'Slice beef mortadella', 'Fried egg'],
      },
    },

    /* ---------------- Sandwiches ---------------- */
    {
      id: 'egg-sandwich', category: 'sandwiches',
      name: 'Egg Sandwich', amharic: 'እንቁላል ሳንድዊች', price: 390.44,
      description: 'Fried egg, mayonnaise, tomato, lettuce.',
      image: null,
    },
    {
      id: 'cheese-sandwich', category: 'sandwiches',
      name: 'Cheese Sandwich', amharic: 'ቺዝ ሳንድዊች', price: 390.44,
      description: 'Slice cheese, mayonnaise, tomato, lettuce.',
      image: null,
    },
    {
      id: 'ham-cheese-sandwich', category: 'sandwiches',
      name: 'Ham & Cheese Sandwich', amharic: 'ሀምና ቺዝ ሳንድዊች', price: 433.91,
      description: 'Slice beef mortadella, slice cheese, mayonnaise, tomato, lettuce, chili pepper.',
      image: 'ham-cheese-sandwich.jpg',
    },
    {
      id: 'french-fries', category: 'sandwiches',
      name: 'French Fries', price: 433.91,
      description: 'A serving of French fries.',
      image: 'french-fries.jpg',
    },

    /* ---------------- Burger Extras ---------------- */
    {
      id: 'burger-extra-topping', category: 'burger-extras',
      name: 'Burger Extra Topping', price: 77.40,
      description: 'Slice of cheese, slice of beef or egg, ketchup, mayonnaise.',
      image: null,
    },
    {
      id: 'burger-extra-fries', category: 'burger-extras',
      name: 'Burger Extra Fries', price: 112.18,
      description: 'Extra fries to go with your burger.',
      image: 'french-fries.jpg',
    },
    {
      id: 'burger-takeaway-box', category: 'burger-extras',
      name: 'Burger Takeaway Box', price: 33.91,
      description: 'Takeaway box for your burger.',
      image: null,
    },

    /* ---------------- Wraps ---------------- */
    {
      id: 'chicken-wrap-big', category: 'wraps',
      name: 'Chicken Wrap Big', amharic: 'የዶሮ ዋርማ', price: 999.13,
      description: 'Grilled chicken, mozzarella cheese, beef mortadella, onion, tomato, chili pepper.',
      image: 'chicken-wrap.jpg',
    },
    {
      id: 'chicken-wrap-medium', category: 'wraps',
      name: 'Chicken Wrap Medium', amharic: 'የዶሮ ሸዋርማ', price: 825.22,
      description: 'Grilled chicken, mozzarella cheese, beef mortadella, onion, tomato, chili pepper.',
      image: 'chicken-wrap.jpg',
    },
    {
      id: 'fish-wrap', category: 'wraps',
      name: 'Fish Wrap', amharic: 'የአሳ ሸዋርማ', price: 825.22,
      description: 'Grilled fish, onion, tomato, chili pepper.',
      image: 'fish-wrap.jpg',
    },
    {
      id: 'tuna-wrap-big', category: 'wraps',
      name: 'Tuna Wrap Big', amharic: 'የቱና ሸዋርማ', price: 868.70,
      description: 'Tuna, onion, tomato, chili pepper.',
      image: 'tuna-wrap-stacked.jpg',
    },
    {
      id: 'tuna-wrap-medium', category: 'wraps',
      name: 'Tuna Wrap Medium', amharic: 'የቱና ሸዋርማ', price: 781.74,
      description: 'Tuna, onion, tomato, chili pepper.',
      image: 'tuna-wrap-with-fries.jpg',
    },
    {
      id: 'vegetable-wrap', category: 'wraps',
      name: 'Vegetable Wrap', amharic: 'የአትክልት ሸዋርማ', price: 607.83,
      description: 'Mix of well-cooked vegetables.',
      image: 'vegetable-wrap.jpg',
    },

    /* ---------------- Fasting Sandwiches ---------------- */
    {
      id: 'fish-sandwich', category: 'fasting-sandwiches',
      name: 'Fish Sandwich', amharic: 'አሳ ሳንድዊች', price: 520.87,
      description: 'Fish sandwich from the fasting menu.',
      image: 'fish-sandwich.jpg',
    },
    {
      id: 'tuna-sandwich', category: 'fasting-sandwiches',
      name: 'Tuna Sandwich', amharic: 'ቱና ሳንድዊች', price: 738.26,
      description: 'Tuna, tomato, onion, ketchup.',
      image: 'tuna-sandwich.jpg',
    },
    {
      id: 'vegetable-sandwich', category: 'fasting-sandwiches',
      name: 'Vegetable Sandwich', amharic: 'አትክልት ሳንድዊች', price: 520.87,
      description: 'Mix of well-cooked vegetables.',
      image: 'vegetable-sandwich.jpg',
    },

    /* ---------------- Pizza Lover ---------------- */
    {
      id: 'wow-special-pizza', category: 'pizza-lover',
      name: 'WOW Special Pizza', amharic: 'ዋው ስፔሻል', price: 938.26,
      description: 'Tomato sauce, mozzarella cheese, beef, beef mortadella, chicken, green pepper, boiled egg, mushroom, olive, onion, oregano.',
      tagline: 'Beef, mortadella, chicken, mushroom and olive on mozzarella.',
      image: 'pizza-wow-special.jpg',
    },
    {
      id: 'chicken-pizza', category: 'pizza-lover',
      name: 'Chicken Pizza', price: 825.22,
      description: 'Tomato sauce, mozzarella cheese, chicken, onion, oregano.',
      image: 'pizza-chicken-onion.jpg',
    },
    {
      id: 'bbq-chicken-wing', category: 'pizza-lover',
      name: 'BBQ Chicken Wing', price: 720.87,
      description: 'Served with fries and coleslaw salad.',
      image: 'bbq-chicken-wings.jpg',
    },
    {
      id: 'margarita-pizza', category: 'pizza-lover',
      name: 'Margarita Pizza', amharic: 'ማርጋሪታ', price: 564.35,
      description: 'Tomato sauce, mozzarella cheese, oregano.',
      image: 'pizza-margherita.jpg',
    },
    {
      id: 'meat-lover-beef-pizza', category: 'pizza-lover',
      name: 'Meat Lover / Beef Pizza', amharic: 'ሚት ኣሸር ፣ቢፍ ፒዛ', price: 781.74,
      description: 'Tomato sauce, mozzarella cheese, beef, green pepper, white onion, oregano.',
      image: 'pizza-meat-lover.jpg',
    },
    {
      id: 'pizzala-pizza', category: 'pizza-lover',
      name: 'Pizzala Pizza', price: 781.74,
      description: 'Tomato sauce, mozzarella cheese, burger beef, slice tomato, oregano.',
      image: 'pizza-beef-cheese-pull.jpg',
    },
    {
      id: 'chicken-pesto-pizza', category: 'pizza-lover',
      name: 'Chicken Pesto Pizza', price: 781.74,
      description: 'Pesto sauce, mozzarella cheese, chicken, cherry tomatoes.',
      image: 'pizza-chicken-pesto.jpg',
    },
    {
      id: 'hawaiian-pizza', category: 'pizza-lover',
      name: 'Hawaiian Pizza', price: 781.74,
      description: 'Tomato sauce, mozzarella cheese, beef mortadella, pineapple, red onion.',
      image: 'pizza-hawaiian.jpg',
    },
    {
      id: 'extra-pizza-topping', category: 'pizza-lover',
      name: 'Extra Pizza Topping', price: 173.05,
      description: 'Cheese or beef.',
      image: 'pizza-cheese-pull.jpg',
      options: {
        label: 'Choose your topping',
        required: true,
        choices: ['Cheese', 'Beef'],
      },
    },
    {
      id: 'tuna-pizza', category: 'pizza-lover',
      name: 'Tuna Pizza', price: 825.22,
      description: 'Tomato sauce, mozzarella cheese, tuna, onion, oregano.',
      image: 'pizza-tuna.jpg',
    },
  ];

  // Order shown in the "Popular" section on the home page.
  const FEATURED_IDS = [
    'wow-special-burger',
    'wow-double-burger',
    'cheese-burger',
    'beef-burger',
    'chicken-special-burger',
    'wow-special-pizza',
  ];

  window.WOW_DATA = { RESTAURANT, CATEGORIES, MENU, FEATURED_IDS };
})();
