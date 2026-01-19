import { View, Text, Button, ScrollView, StyleSheet } from "react-native";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function CartScreen({ navigation }: any) {
  const { cart, updateQuantity, removeItem, total } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🛒 Your Cart</Text>

      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty</Text>
      ) : (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onInc={() => updateQuantity(item.id, item.quantity + 1)}
              onDec={() => updateQuantity(item.id, item.quantity - 1)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </ScrollView>
      )}

      {/* Total & Checkout */}
      {cart.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ৳{total.toFixed(2)}</Text>
          <Button
            title="Proceed to Checkout"
            onPress={() => navigation.navigate("Checkout")}
            color="#28a745"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#888",
  },
  footer: {
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  total: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "right",
  },
});
