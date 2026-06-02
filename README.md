# ShopEase

A simple Flipkart-inspired e-commerce mobile application built with React Native and Expo Router. The application demonstrates essential mobile development concepts such as navigation, state management, reusable components, responsive layouts, and list rendering while using locally stored data.

---

## Features

### Home Screen

- Auto-scrolling image carousel
- Pagination dots
- Featured products grid
- Trending products list

### Categories Screen

- Product category selection
- Dynamic product filtering
- Horizontal category navigation
- Grid-based product display

### Product Details Screen

- Dynamic routing using Expo Router
- Product information display
- Add to Cart functionality

### Cart Screen

- View added products
- Increase or decrease quantity
- Remove products
- Calculate total cart value
- Clear entire cart

### About Screen

- Developer information
- Technologies used
- GitHub repository link

---

## Technologies Used

- React Native
- Expo
- Expo Router
- TypeScript
- React Hooks
  - useState
  - useEffect
  - useRef
- React Context API
- FlatList
- ScrollView
- Ionicons

---

## Concepts Demonstrated

This project was created to demonstrate the following React Native concepts:

- Bottom Tab Navigation
- Expo Router Navigation
- Dynamic Routes
- Vector Icons (Ionicons)
- Image Carousel / Slider
- Auto Scrolling Banner
- Pagination Dots
- FlatList Rendering
- Grid Layout
- Reusable Product Cards
- Responsive Design
- Global State Management using Context API
- React Hooks

---

## Project Structure

```text
app
│
├── _layout.tsx
│
├── (tabs)
│   ├── _layout.tsx
│   ├── home.tsx
│   ├── categories.tsx
│   ├── cart.tsx
│   └── about.tsx
│
└── product
    └── [id].tsx

components
│
├── BannerCarousel.tsx
└── ProductCard.tsx

context
│
└── CartContext.tsx

data
│
├── banners.ts
├── categories.ts
└── products.ts

types
│
└── index.ts
```

---

## Installation

```bash
// Clone the Repository
git clone https://github.com/CoolSunflower/ShopEase

// Navigate to Project Folder
cd ShopEase

// Install Dependencies
npm install

// Start Development Server
npx expo start
```

---

## Screens

- Home: Displays promotional banners, featured products, and trending products.
- Categories: Allows users to browse products by category.
- Product Details: Displays product information and allows products to be added to the cart.
- Cart: Displays selected products and cart summary.
- About: Displays project and developer information.

---

## Future Improvements

- Product search functionality
- Favorites/Wishlist feature
- Product reviews and ratings
- Persistent storage using AsyncStorage
- Backend integration
- User authentication
- Checkout workflow

---

## Author

Adarsh Gupta
GitHub: https://github.com/CoolSunflower/

---

## License

This project was developed for educational purposes as part of a React Native Bootcamp assignment.
