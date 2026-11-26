# WOW Burger 4 Kilo website
Plain HTML/CSS/JS, no build step.

Run locally:  `python3 -m http.server 8000`  then open http://localhost:8000
(or `npx serve`). Opening index.html directly also works.

Edit the menu: js/menu-data.js (prices, names, ingredients, options, featured list, phone numbers).
Add photos: put files in assets/images/food/ and set `image: 'file.jpg'` on the item;
set `storefront` in menu-data.js for the About photo.
