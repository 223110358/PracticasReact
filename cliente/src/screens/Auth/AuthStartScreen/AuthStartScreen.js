import { Text, Image, View, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./AuthStartScreen.styles";
import { assets } from "../../../assets";

export function AuthStartScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={assets.image.jpg.auth1}
          style={styles.image}
        />

        <Text style={styles.title}>Bienvenido a AppChat</Text>

        <Text style={styles.subtitle}>
          Conecta de forma rápida y segura con las personas que más te importan.
        </Text>

        <Text style={styles.legal}>
          Al continuar, aceptas nuestros{" "}
          <Text style={styles.link}>Términos y Condiciones</Text> y{" "}
          <Text style={styles.link}>Política de Privacidad</Text>.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate("LoginScreen")}
        >
          <Text style={styles.buttonText}>ACEPTAR Y CONTINUAR</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}