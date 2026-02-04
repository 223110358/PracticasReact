import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { screens } from "../../../Utils";
import { styles } from "./LoginScreen.styles";

export function LoginScreen() {
  const navigation = useNavigation();

  const goToRegister = () => {
    navigation.navigate(screens.auth.registerScreen);
  };

  return (
    <View style={styles.content}>
      <View>
        <Text style={styles.title}>
          Comienza a chatear con AppChat
        </Text>

        <View style={styles.formPlaceholder}>
          <Text style={{ color: "#8696A0" }}>
            Formulario de login
          </Text>
        </View>

        <Text style={styles.register} onPress={goToRegister}>
          Regístrate
        </Text>
      </View>

      <Text style={styles.info}>
        La edad mínima para ingresar en AppChat es +18 años.
        Consulta las políticas de privacidad y seguridad de AppChat.
      </Text>
    </View>
  );
}