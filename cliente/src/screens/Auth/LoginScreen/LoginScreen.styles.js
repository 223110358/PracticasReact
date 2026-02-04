import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: "#0B141A", // similar a WhatsApp dark
    paddingHorizontal: 24,
    paddingTop: 60,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },

  // aquí luego irá el formulario
  formPlaceholder: {
    marginVertical: 32,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#111B21",
    borderWidth: 1,
    borderColor: "#1F2C34",
  },

  register: {
    color: "#00A884", // verde WhatsApp
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
  },

  info: {
    fontSize: 12,
    color: "#8696A0",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 24,
  },
});