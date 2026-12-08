# Mega Menu UI Upgrade

Responsive, runnable HTML/CSS/JavaScript recreation of the uploaded 12.1-second video.

## Screen content reproduced
- Heading: MEGA MENU UI UPGRADE — HTML | CSS | JS
- Basic Mega Menu: Home, Products, Services, About navigation; Products dropdown with Men, Women and Accessories columns.
- Basic categories:
  - Men: T-Shirts, Jeans, Shoes
  - Women: Dresses, Tops, Bags
  - Accessories: Watches, Sunglasses, Belts
- Premium Mega Menu: Home, Products, Collections, Offers (NEW).
- Premium feature card: NEW COLLECTION, Summer Vibes 2024, descriptive copy, Explore Now button and local sneaker illustration.
- Premium category columns: Men (T-Shirts, Shirts, Jeans, Shoes), Women (Dresses, Tops, Kurtis, Bags), Accessories (Watches, Sunglasses, Belts, Wallets), each with View All.
- Special For You cards: New Arrivals (NEW), Best Sellers (HOT), Mega Sale (-50%).
- HTML, CSS and JavaScript code preview panels.

## Interactions
- Basic and Premium Products buttons independently toggle their mega menus.
- Escape closes both menus.
- Offers and demo category links show a small status message.
- Responsive desktop/tablet/mobile layout.
- Keyboard-focus styles and accessible expanded-state attributes.

## Run
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Source fidelity
Visible screen labels, menu groupings, feature-card copy and readable code fragments have been recreated. The video shows `.premium-category > a:not(.view-all)`, `.special-card` styling and the menu `classList.toggle("show")` interaction pattern; corresponding implementation is included. The tiny code panels do not expose the full original source, so missing details are reconstructed. Navigation links are demo anchors; no ecommerce backend or product catalogue is connected.
