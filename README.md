# Featured Product Section

This is my submission for the Code To Couture Web Developer Intern assignment.

**Live link:** Live link: https://ctc-featured-product.vercel.app/

I built a product section for a made-up label, Maison Noor, using only HTML, CSS and vanilla JavaScript.

## How to run
Download the repo and open `index.html` in a browser. No install or build step.

## What works
- Three colours, each with its own image and stock
- Sold-out sizes are struck through and can't be selected
- Quantity selector, limited to the stock available
- Cart drawer where you can change quantity or remove items
- "You may also like" row with arrows, and swipe on mobile

## Folder structure
- `index.html` – page layout
- `css/styles.css` – all styling
- `js/data.js` – products, prices and stock
- `js/app.js` – all the interactions
- `images/` – product images

## Decisions I made
I kept the product data separate from the logic, so adding a colour or changing stock only needs an edit in `data.js`.

In `app.js`, a click updates a `state` object and `render()` redraws the page. This keeps the cart count, sizes and stock in sync.

If you pick a size and then switch to a colour where it's sold out, I don't change your size automatically. I show a message instead, because you could end up ordering the wrong one.

I went with a clean white layout and one font so the product stays in focus.

## What I'd improve with more time
- Save the cart so it stays after a refresh
- Add more photo angles and a size guide
- Build it as a Shopify Liquid section with real variant stock