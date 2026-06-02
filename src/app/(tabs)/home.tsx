import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import BannerCarousel from "../../components/BannerCarousel";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export default function HomeScreen() {
  // First 4 products as featured
  const featuredProducts = products.slice(0, 4);

  // Remaining products as trending
  const trendingProducts = products.slice(4, 8);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Banner Section */}
      <BannerCarousel />

      {/* Featured Products */}
      <Text style={styles.sectionTitle}>Featured Products</Text>

      <FlatList
        data={featuredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        scrollEnabled={false}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <ProductCard product={item} />
          </View>
        )}
      />

      {/* Trending Products */}
      <Text style={styles.sectionTitle}>Trending Products</Text>

      <FlatList
        data={trendingProducts}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 }}>
            <ProductCard product={item} />
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#F9FAFB",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 12,
  },

  row: {
    justifyContent: "space-between",
  },

  gridItem: {
    width: "48%",
  },
});
