# Kiri — Modern Minimalist E-Commerce Platform

Kiri is a clean, modern, and highly responsive e-commerce web application built from the ground up to showcase a premium online shopping experience. This project was developed as a technical assessment, prioritizing optimized state architecture, clean component isolation, and high-performance layout rendering without relying on bulk styling frameworks.

---

## 📸 Screenshot

![Kiri App Screenshot](public/screen1.PNG)

---

## 🚀 Setup & Installation

1. **Clone the repository and navigate into the root directory:**
   ```bash
   git clone <your-repository-url>
   cd kiri
   ```

2. **Install the core dependencies:**
   ```bash
   npm install
   ```

3. **Start the local Vite development server:**
   ```bash
   npm run dev
   ```
   > If port conflicts occur, the project is pre-configured in `vite.config.js` to fall back to `127.0.0.1:3000`.

4. **Production Build (Optional):**
   ```bash
   npm run build
   ```

---

## 🛠️ Tech Stack

### What We Used

| Layer | Technology |
|---|---|
| Core Engine | React.js via Vite |
| Routing | react-router-dom |
| State Management | React Context API (`CartContext`) |
| Styling | Pure CSS Modules (Grid + Flexbox) |
| Data | Local mock JSON (30 products) |
| Persistence | Web Storage API (`localStorage`) |

### What We Intentionally Avoided

- ❌ **No TypeScript** — omitted per project constraints for a lightweight prototype
- ❌ **No Tailwind CSS or Component Libraries** — built entirely with custom vanilla CSS

---

## 📁 Project Structure

```
kiri/
├── public/
├── src/
│   ├── components/         # Reusable global layout items
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── context/            # Global State Engine (Cart & Wishlist)
│   │   └── CartContext.jsx
│   ├── data/               # Mock Data Layer (30 products)
│   │   └── products.js
│   ├── pages/              # Primary Routed View Layouts
│   │   ├── ProductListing/
│   │   │   ├── ProductListing.jsx
│   │   │   ├── ProductListing.css
│   │   │   ├── FilterSidebar.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── ProductDetails/
│   │   │   ├── ProductDetails.jsx
│   │   │   └── ProductDetails.css
│   │   └── Cart/
│   │       ├── Cart.jsx
│   │       └── Cart.css
│   ├── App.jsx             # Core Router Setup
│   ├── App.css             # Global Typography & Token Defaults
│   └── main.jsx
├── vercel.json             # Edge deployment redirect rules
├── vite.config.js
└── package.json
```

---

## 💡 Features

### Functional Deliverables

- **Dynamic Product Details View** — Dynamic URL parameter lookups (`/product/:id`) via `useParams`, displaying all 5 core fields (Image, Name, Price, Description, Category).
- **Search & Filtering Pipeline** — Memoized sorting and matching via `useMemo`. Supports string search, category filtering, and concurrent price/alphabet sorting without unnecessary re-renders.
- **Robust Boundary Guard Rails** — Empty-state handlers for the search grid and cart, plus error boundaries for invalid product ID routes.

### Bonus Features

- **30-Product Catalog Pagination** — 6 items per page with automatic viewport scroll on page change.
- **Persistent Wishlist Engine** — Heart icon toggles bookmarking directly from catalog cards, persisted via `localStorage`.
- **Button Feedback Animations** — Checkout button shifts to "✓ Added to Cart" state for instant micro-interaction feedback.
- **Edge Routing Stability** — `vercel.json` catch-all rewrites prevent SPA 404 errors on deployment.
