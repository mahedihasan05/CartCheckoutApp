import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CartItemType } from "../context/CartContext";

export default function CartItem({
  item,
  onInc,
  onDec,
  onRemove,
}: {
  item: CartItemType;
  onInc: () => void;
  onDec: () => void;
  onRemove: () => void;
}) {
  return (
    <View style={styles.container}>
      {/* Product Name */}
      <Text style={styles.name} numberOfLines={2}>
        {item.name}
      </Text>

      {/* Quantity + Price Row */}
      <View style={styles.row}>
        {/* Quantity controls */}
        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={[styles.qtyBtn, item.quantity === 1 && styles.disabledBtn]}
            onPress={onDec}
            disabled={item.quantity === 1}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qtyNumber}>{item.quantity}</Text>

          <TouchableOpacity style={styles.qtyBtn} onPress={onInc}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Price */}
        <Text style={styles.price}>৳{(item.price * item.quantity).toFixed(2)}</Text>
      </View>

      {/* Remove button */}
      <TouchableOpacity onPress={onRemove}>
        <Text style={styles.remove}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fff",
    width: "100%",
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 10,
    flexShrink: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  disabledBtn: {
    backgroundColor: "#ccc",
  },
  qtyText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  qtyNumber: {
    marginHorizontal: 10,
    fontSize: 16,
    minWidth: 20,
    textAlign: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    flexShrink: 1,
    textAlign: "right",
  },
  remove: {
    color: "red",
    marginTop: 10,
  },
});
