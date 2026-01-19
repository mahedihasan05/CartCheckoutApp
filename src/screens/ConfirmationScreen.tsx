import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function ConfirmationScreen({ route, navigation }: any) {
  const { total } = route.params;

  return (
    <View style={styles.container}>
      {/* Success Icon */}
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>✓</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Order Confirmed!</Text>
      <Text style={styles.subtitle}>
        Thank you for your purchase 🎉
      </Text>

      {/* Summary Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Payment Status</Text>
          <Text style={styles.success}>Successful</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Total Paid</Text>
          <Text style={styles.amount}>৳ {total}</Text>
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  icon: {
    color: "#fff",
    fontSize: 44,
    fontWeight: "bold",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
  success: {
    color: "#16A34A",
    fontWeight: "600",
  },
  amount: {
    fontSize: 18,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
