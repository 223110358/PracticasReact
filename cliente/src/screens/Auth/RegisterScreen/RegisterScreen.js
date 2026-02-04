import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./RegisterScreen.styles";

export function RegisterScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.content}>
      <View>
        <Text style={styles.title}>Crea tu cuenta</Text>
        <Text style={styles.subtitle}>
          Regístrate para comenzar a chatear con AppChat
        </Text>

        <View style={styles.formPlaceholder}>
          <Text style={{ color: "#8696A0" }}>
            Formulario de registro
          </Text>
        </View>
      </View>

      <Text style={styles.back} onPress={navigation.goBack}>
        Iniciar sesión
      </Text>
    </View>
  );
}