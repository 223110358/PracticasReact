import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: "#0B141A", // mismo fondo que Login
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

  subtitle: {
    fontSize: 16,
    color: "#8696A0",
    lineHeight: 22,
    marginBottom: 32,
  },

  // contenedor del formulario
  formPlaceholder: {
    backgroundColor: "#111B21",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1F2C34",
  },

  back: {
    color: "#00A884", // verde WhatsApp
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 24,
  },
});