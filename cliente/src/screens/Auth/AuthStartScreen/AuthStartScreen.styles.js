import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const IMAGE_SIZE = width * 0.55;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },

  scrollContent: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 160, // espacio para el botón
  },

  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: IMAGE_SIZE / 2,
    marginBottom: 32,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#ffffff", // color WhatsApp
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: "#ffffff",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },

  legal: {
    fontSize: 13,
    color: "#ffffff",
    textAlign: "center",
    lineHeight: 18,
  },

  link: {
    color: "#00A884", // verde WhatsApp
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#000000",
    borderTopWidth: 1,
    borderTopColor: "#E9EDEF",
  },

  button: {
    backgroundColor: "#00A884",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});