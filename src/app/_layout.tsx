import { CartProvider } from "@/context/CardContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        {/* Bottom Tab Navigator */}
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        {/* Product Details Screen */}
        <Stack.Screen
          name="product/[id]"
          options={{
            title: "Product Details",
          }}
        />
      </Stack>
    </CartProvider>
  );
}
