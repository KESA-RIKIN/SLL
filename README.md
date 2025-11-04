# 🥬 FreshMart - Modern E-Commerce for Fresh Fruits & Vegetables

A high-performance, modern e-commerce website inspired by Zepto and Blinkit, built with React, TailwindCSS, and Framer Motion.

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, vibrant design with smooth animations
- 🛒 **Full Shopping Experience** - Browse, search, filter, add to cart, and checkout
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Mobile-first, works on all devices
- ⚡ **Fast Performance** - Optimized with React and Vite
- 🎭 **Smooth Animations** - Framer Motion animations throughout
- 🎯 **Search & Filter** - Find products quickly with search and filters
- 🛍️ **Cart Management** - Add, remove, and update quantities
- ✅ **Checkout Flow** - Complete order placement with delivery slots

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── AddToCartAnimation.jsx
├── context/             # React Context providers
│   ├── CartContext.jsx
│   └── ThemeContext.jsx
├── data/                # Product data
│   └── products.js
├── pages/               # Page components
│   ├── HomePage.jsx
│   ├── ProductListingPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── CartPage.jsx
│   └── CheckoutPage.jsx
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎨 Design Features

- **Color Palette**: Fresh green (#2ecc71) as primary color
- **Typography**: Clean, modern fonts
- **Cards**: Rounded corners with smooth shadows
- **Animations**: Hover effects and smooth transitions
- **Icons**: Lucide React icons throughout

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Vite** - Build tool
- **Lucide React** - Icons

## 📄 Pages

1. **Homepage** - Hero section, categories, best sellers, testimonials
2. **Product Listing** - Grid view with filters and sorting
3. **Product Detail** - Detailed product information
4. **Cart** - Shopping cart with quantity controls
5. **Checkout** - Order placement form

## 🎯 Key Features

### Shopping Experience
- Search products by name
- Filter by category and price range
- Sort by price, name, or rating
- View product details with nutritional info
- Add to cart with quantity selection
- Manage cart items (add, remove, update quantity)

### Animations
- Flying animation when items are added to cart
- Smooth page transitions
- Hover effects on cards and buttons
- Stagger animations for lists

### Dark Mode
- Toggle between light and dark themes
- Persists preference in localStorage
- Smooth theme transitions

## 🚀 Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📝 Notes

- This is a demo application with dummy product data
- No real payment processing is implemented
- Product images are from Unsplash
- All transactions are simulated

## 🎉 Enjoy Shopping!

Feel free to explore the website and add fresh fruits and vegetables to your cart!

