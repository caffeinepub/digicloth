# DigiCloth

## Current State
New project. Only scaffold files exist (empty Motoko actor, no frontend pages).

## Requested Changes (Diff)

### Add
- Full e-commerce fashion/apparel store with 8 pages
- In-memory state management (no backend persistence required)
- Simulated demo auth (one-click demo login, no real auth)
- Admin panel with simple demo password gate
- Product catalog with 12+ apparel items across categories (Men, Women, Accessories)
- Shopping cart with real-time updates
- Multi-step checkout flow (address + payment)
- Order success page with order summary
- User profile/account page
- Admin dashboard with product management, order viewing, analytics

### Modify
- Backend: minimal actor for type definitions only (all data in frontend)

### Remove
- Nothing (new project)

## Implementation Plan

### Data & State (frontend only)
- `useStore` Zustand-like context: cart, user session, orders, products
- Demo user: `demo@digicloth.com` / `demo123` or one-click demo button
- Admin gate: password `admin123`
- Product data: 12 products with name, price, category, images, sizes, colors, rating, stock

### Pages
1. **Landing (/)** -- Hero banner, featured categories, new arrivals, trending section, newsletter
2. **Products (/products)** -- Grid with filters (category, price, size), sort, search
3. **Product Detail (/products/:id)** -- Gallery, size/color selector, add to cart, reviews, related
4. **Cart (/cart)** -- Item list, quantity controls, subtotal, promo code, checkout CTA
5. **Checkout (/checkout)** -- 3 steps: Address → Payment → Review; form validation
6. **Order Success (/order-success)** -- Confirmation, order number, summary, continue shopping
7. **Profile (/profile)** -- Account info, order history, address book, wishlist
8. **Admin (/admin)** -- Dashboard stats, product CRUD, order table, analytics chart

### Components
- Navbar (glassmorphism, responsive with hamburger)
- ProductCard (image, name, price, rating, add-to-cart)
- CartItem
- CheckoutStepper
- FilterSidebar
- StarRating
- SizeSelector
- ColorSwatch
- AdminSidebar
- Modal (for quick-view, login)

### Design System
- Primary: charcoal #1B1C1E
- Accent: luxury gold #B79A57
- Surface: white #FFFFFF / warm gray #F5F2EE
- Font: Playfair Display (headings) + Inter (body)
- Radius: 12-16px cards, 8-10px buttons
- Shadows: subtle, layered
