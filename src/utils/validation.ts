export const validateCheckout = (
  name: string,
  address: string,
  city: string,
  card: string,
  expiry: string
) => {
  if (!name || !address || !city || !card || !expiry) {
    return "All fields are required";
  }

  if (card.length < 8) {
    return "Card number must be at least 8 digits";
  }

  return "";
};
