import { useCart } from "@/context/CardContext";
import { useLocalSearchParams } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { products } from "../../data/products";

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Product Image */}
      <Image source={product.image} style={styles.image} resizeMode="contain" />

      {/* Product Details */}
      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>₹{product.price}</Text>

        <Text style={styles.rating}>⭐ {product.rating}</Text>

        <Text style={styles.descriptionTitle}>Description</Text>

        <Text style={styles.description}>{product.description}</Text>

        {/* Add To Cart Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.buttonText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 300,
  },

  content: {
    padding: 16,
  },

  name: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 10,
  },

  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4F46E5",
    marginBottom: 10,
  },

  rating: {
    fontSize: 18,
    marginBottom: 20,
  },

  descriptionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#4B5563",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
