import { Product } from "../types";

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 2499,
    categoryId: "1",
    image: require("../assets/products/headphones.jpg"),
    description: "Bluetooth noise-cancelling wireless headphones.",
    rating: 4.5,
  },

  {
    id: "2",
    name: "Gaming Keyboard",
    price: 1999,
    categoryId: "1",
    image: require("../assets/products/keyboard.jpg"),
    description: "Mechanical RGB gaming keyboard.",
    rating: 4.3,
  },

  {
    id: "3",
    name: "Smart Watch",
    price: 3499,
    categoryId: "1",
    image: require("../assets/products/watch.jpg"),
    description: "Fitness tracking smart watch.",
    rating: 4.4,
  },

  {
    id: "4",
    name: "Men's Sneakers",
    price: 1799,
    categoryId: "2",
    image: require("../assets/products/shoes.jpg"),
    description: "Comfortable everyday sneakers.",
    rating: 4.2,
  },

  {
    id: "5",
    name: "Denim Jacket",
    price: 1499,
    categoryId: "2",
    image: require("../assets/products/jacket.jpg"),
    description: "Stylish blue denim jacket.",
    rating: 4.1,
  },

  {
    id: "6",
    name: "Programming Book",
    price: 799,
    categoryId: "3",
    image: require("../assets/products/book.jpg"),
    description: "Learn React Native from scratch.",
    rating: 4.8,
  },

  {
    id: "7",
    name: "Football",
    price: 699,
    categoryId: "4",
    image: require("../assets/products/football.jpg"),
    description: "Professional training football.",
    rating: 4.6,
  },

  {
    id: "8",
    name: "Yoga Mat",
    price: 999,
    categoryId: "4",
    image: require("../assets/products/yogamat.jpg"),
    description: "Premium anti-slip yoga mat.",
    rating: 4.4,
  },

  {
    id: "9",
    name: "Table Lamp",
    price: 899,
    categoryId: "5",
    image: require("../assets/products/lamp.jpeg"),
    description: "Modern LED table lamp.",
    rating: 4.2,
  },

  {
    id: "10",
    name: "Wall Clock",
    price: 599,
    categoryId: "5",
    image: require("../assets/products/clock.jpg"),
    description: "Minimalist wall clock.",
    rating: 4.1,
  },
];
