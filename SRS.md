# Software Requirements Specification (SRS)

## Project Title

**ShopEase Lite - React Native Shopping App**

### 1. Introduction

#### 1.1 Purpose

The purpose of this project is to develop a simple e-commerce mobile application using React Native and Expo Router that demonstrates navigation, lists, state management, UI components, and responsive design.

#### 1.2 Scope

The application will simulate a shopping platform similar to Flipkart but will operate entirely using locally stored data without any backend or database integration.

Users will be able to:

- Browse products from the Home screen
- View product categories
- Navigate through category-specific products
- View product details
- Add/remove products from cart
- View cart contents
- Access an About/Profile page

---

## 2. Functional Requirements

### FR-1 Home Screen

The Home screen shall:

- Display a welcome banner
- Display an auto-scrolling image carousel
- Show pagination dots
- Display featured products
- Display trending products using FlatList
- Allow navigation to Product Details

**Concepts Covered**

- Image Slider
- Auto Scroll Banner
- Pagination Dots
- FlatList
- Responsive Design

---

### FR-2 Categories Screen

The Categories screen shall:

- Display a list of product categories
- Allow users to select a category
- Display products belonging to the selected category
- Use local filtering of data

Example:

```
Electronics
Fashion
Books
Sports
```

Selecting Electronics:

```
Laptop
Headphones
Monitor
Keyboard
```

**Concepts Covered**

- Nested FlatLists
- useState
- Conditional Rendering

---

### FR-3 Product Details Screen

The Details screen shall:

- Receive product information through route parameters
- Display:
  - Product Image
  - Product Name
  - Price
  - Description
  - Category
- Provide Add to Cart button

**Concepts Covered**

- Expo Router Dynamic Routes
- Passing Parameters
- Reusable Components

---

### FR-4 Cart Screen

The Cart screen shall:

- Display all cart items
- Show quantity
- Show total price
- Allow removing products
- Allow increasing/decreasing quantity

**Concepts Covered**

- useState
- Array Manipulation
- FlatList

---

### FR-5 About/Profile Screen

The About screen shall display:

- Developer Name
- Technologies Used
- App Version
- GitHub Link

**Concepts Covered**

- Static UI Design
- Responsive Layout

---

# 3. Application Structure

```
app
│
├── (tabs)
│   ├── home.tsx
│   ├── categories.tsx
│   ├── cart.tsx
│   └── about.tsx
│
├── product
│   └── [id].tsx
│
└── _layout.tsx

components
│
├── ProductCard.tsx
├── CategoryCard.tsx
├── BannerCarousel.tsx
├── CartItem.tsx
└── PaginationDots.tsx

data
│
├── products.ts
├── categories.ts
└── banners.ts

context
│
└── CartContext.tsx
```

---

# Screen Flow

```text
Home
 │
 ├── Product Details
 │
Categories
 │
 ├── Category Products
 │     │
 │     └── Product Details
 │
Cart
 │
About
```
