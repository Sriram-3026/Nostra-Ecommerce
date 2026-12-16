# Nostra-Ecommerce

# Nostra – Fashion & Lifestyle E-commerce Website

Nostra is a front-end e-commerce website for a clothing brand, built with HTML, CSS and vanilla JavaScript. It has a home page, a collections page where shoppers can browse and filter products, and a contact page.

## Features

- **Search:** find products by name as you type.
- **Filters:** narrow products by occasion, colour and arrival type using checkboxes.
- **Sorting:** order by featured, price (low to high, high to low) or name (A to Z).
- **Wishlist:** save products with the heart icon, see the saved count and show only wishlisted items. The list is stored in the browser with `localStorage`.
- **Mobile navigation:** a slide-in side menu for small screens.
- **Contact form:** required-field validation with a confirmation message (front-end only).
- **Offer bar:** a dismissible discount banner on the home page.

## Tech Stack

I used **HTML5** to structure the three pages and **CSS3** for the styling, with Flexbox for the navbar and sections, CSS Grid for the layouts, transitions for hover and menu effects, and a media query for screens up to 768px.

All interactivity is written in **vanilla JavaScript**, without any framework or library. It handles DOM manipulation and events, and uses `data-*` attributes with array methods such as `filter`, `sort` and `some` to combine search, filters, sorting and the wishlist.

For design assets I used **Google Fonts** (Poppins), **Font Awesome** icons and product images from **Unsplash**.

## Project Structure

```
├── index.html        # Home page
├── collection.html   # Product listing
├── contact.html      # Contact form
├── style.css         # Styles
└── script.js         # Interactivity
```

## Run Locally

```bash
git clone https://github.com/Sriram-3026/Nostra-Ecommerce.git
```

Open `index.html` in your browser. No installation or build step is needed.

## Future Improvements

- Shopping cart and checkout
- Product detail pages
- Backend for the contact form and newsletter
