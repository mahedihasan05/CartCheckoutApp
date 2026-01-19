import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState } from "react";
import InputField from "../components/InputField";
import { validateCheckout } from "../utils/validation";
import { useCart } from "../context/CartContext";

export default function CheckoutScreen({ navigation }: any) {
  const { total, clearCart } = useCart();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    const validationError = validateCheckout(
      name,
      address,
      city,
      card,
      expiry
    );

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (card.endsWith("0")) {
        setError("❌ Payment failed. Please try again.");
      } else {
        clearCart();
        navigation.navigate("Confirmation", { total });
      }
    }, 2000);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Checkout</Text>

        {/* Address Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📦 Delivery Details</Text>

          <InputField label="Full Name" value={name} onChange={setName} />
          <InputField label="Address" value={address} onChange={setAddress} />
          <InputField label="City" value={city} onChange={setCity} />
        </View>

        {/* Payment Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>💳 Payment Information</Text>

          <InputField label="Card Number" value={card} onChange={setCard} />
          <InputField
            label="Expiry Date (MM/YY)"
            value={expiry}
            onChange={setExpiry}
          />
        </View>

        {/* Error */}
        {error ? <Text style={styles.error}>{error}</Text> : null}

        {/* Summary */}
        <View style={styles.summary}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.total}>৳ {total}</Text>
        </View>

        {/* Pay Button */}
        <TouchableOpacity
          style={[styles.payBtn, loading && styles.disabled]}
          onPress={handlePayment}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.payText}>Pay Now</Text>
          )}
        </TouchableOpacity>

        {/* Extra space to prevent keyboard hiding button */}
        <View style={{ height: 50 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#F4F6FA",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  error: {
    color: "#DC2626",
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "500",
  },
  summary: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  totalLabel: {
    fontSize: 15,
    color: "#666",
  },
  total: {
    fontSize: 18,
    fontWeight: "bold",
  },
  payBtn: {
    backgroundColor: "#4F46E5",
    marginTop: 18,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  disabled: {
    opacity: 0.7,
  },
  payText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
