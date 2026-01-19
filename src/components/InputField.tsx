import { View, TextInput, Text } from "react-native";

export default function InputField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (text: string) => void;
}) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        style={{ borderWidth: 1, padding: 8 }}
      />
    </View>
  );
}
