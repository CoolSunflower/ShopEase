import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { categories } from "../../data/categories";
import { products } from "../../data/products";

import ProductCard from "../../components/ProductCard";

export default function CategoriesScreen() {
  // Default selected category
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);

  // Filter products based on selected category
  const filteredProducts = products.filter(
    (product) => product.categoryId === selectedCategory,
  );

  return (
    <View style={styles.container}>
      {/* Screen Title */}
      <Text style={styles.heading}>Categories</Text>

      {/* Category List */}
      <View>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === item.id && styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(item.id)}
            >
              <Text
                style={[
                  styles.categoryText,

                  selectedCategory === item.id && styles.activeCategoryText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Selected Category Name */}
      <Text style={styles.sectionTitle}>
        {categories.find((c) => c.id === selectedCategory)?.name}
      </Text>

      {/* Products */}
      <FlatList
        style={{ flex: 1 }}
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <ProductCard product={item} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 12,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 15,
  },

  categoryList: {
    paddingBottom: 10,
  },

  categoryButton: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
  },

  activeCategory: {
    backgroundColor: "#4F46E5",
  },

  categoryText: {
    color: "#111827",
    fontWeight: "600",
  },

  activeCategoryText: {
    color: "#FFFFFF",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginVertical: 15,
  },

  row: {
    justifyContent: "space-between",
  },

  gridItem: {
    width: "48%",
  },
});
