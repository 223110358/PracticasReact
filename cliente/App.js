import { NavigationContainer } from "@react-navigation/native";
import { NativeBaseProvider } from "native-base";
import { HandlerNavigation } from "./src/navigations";
import { AuthProvider } from "./src/context/AuthContext";

export default function App() {
    return (
        <NativeBaseProvider>
            <NavigationContainer>
                <AuthProvider>
                    <HandlerNavigation />
                </AuthProvider>
            </NavigationContainer>
        </NativeBaseProvider>
    );
}