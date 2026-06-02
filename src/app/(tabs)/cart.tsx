import { useCart } from "@/context/CardContext";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CartScreen() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useCart();

  // Calculate Total
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your Cart Is Empty!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.product.name}</Text>

            <Text style={styles.price}>₹{item.product.price}</Text>

            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => decreaseQty(item.product.id)}
              >
                <Text>-</Text>
              </TouchableOpacity>

              <Text style={styles.quantity}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => increaseQty(item.product.id)}
              >
                <Text>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => removeFromCart(item.product.id)}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Cart Summary */}
      <View style={styles.footer}>
        <Text style={styles.total}>Total: ₹{totalPrice}</Text>

        <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
          <Text style={styles.clearText}>Clear Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 12,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 22,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,

    elevation: 2,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 1,
    },

    shadowOpacity: 0.1,

    shadowRadius: 4,
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
  },

  price: {
    fontSize: 16,
    color: "#4F46E5",
    marginVertical: 8,
  },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },

  qtyButton: {
    width: 35,
    height: 35,

    borderRadius: 18,

    backgroundColor: "#E5E7EB",

    justifyContent: "center",
    alignItems: "center",
  },

  quantity: {
    marginHorizontal: 15,
    fontSize: 18,
    fontWeight: "600",
  },

  remove: {
    color: "red",
    marginTop: 8,
  },

  footer: {
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  total: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },

  clearButton: {
    backgroundColor: "#EF4444",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  clearText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
