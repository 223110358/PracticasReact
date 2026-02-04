import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { screens } from "../Utils";
import { BottomTabNavigation } from "./BottomTabNavigation";
import { CameraScreen, ImageFullScreen, UserProfileScreen } from "../screens/Global";
import { Stack } from "native-base";
import { AddUserGroupScreen, ChangeNameGroupScreen, GroupProfileScreen, GroupScreen } from "../screens/Groups";
import { ChatScreen } from "../screens/Chat";

const Tab = createBottomTabNavigator();

export default function AppNavigation() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name={screens.tab.root}
        component={BottomTabNavigation}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}

// export default function AppNavigation() {
//   <Stack.Navigator>
//     <Stack.Screen
//       name={screens.tab.root}
//       component={BottomTabNavigation}
//       options={{ headerShown: false }}
//     />

//     <Stack.Screen
//     name={screens.global.chatScreen}
//     component={ChatScreen}
//     options={{ 
//       headerShown: false ,
//       contentStyle: styles.stackContent,
//       headerStyle: styles.stackHeader,
//       headerTitleStyle: styles.stackHeaderTitle,
//     }}
//     />
//     <Stack.Screen
//     name={screens.global.groupScreen}
//     component={GroupScreen}
//     options={{ 
//       headerShown: false ,
//       contentStyle: styles.stackContent,
//       headerStyle: styles.stackHeader,
//       headerTitleStyle: styles.stackHeaderTitle,
//     }}
//     />

//     <Stack.Group
//       screenOptions={{ 
//       presentation: 'modal',
//       modalContent: styles.modalContent,
//       modalHeader: styles.modalHeader,
//       modalHeaderTitle: styles.modalHeaderTitle,
//      }}
//     >

//       <Stack.Screen
//         name={screens.global.userProfileScreen}
//         component={UserProfileScreen}
//         options={{ title: "Información del usuario" }}
//       />
      
//       <Stack.Screen
//         name={screens.global.groupProfileScreen}
//         component={GroupProfileScreen}
//         options={{ title: "Información del Grupo" }}
//       />

//       <Stack.Screen
//         name={screens.global.addUserGroupScreen}
//         component={AddUserGroupScreen}
//         options={{ title: "añadir participante" }}
//       />

//       <Stack.Screen
//         name={screens.global.changeNameGroupScreen}
//         component={ChangeNameGroupScreen}
//         options={{ title: "cambiar nombre del grupo" }}
//       />

//       <Stack.Screen
//         name={screens.global.cameraScreen}
//         component={CameraScreen}
//         options={{ headerShown: false }}
//       />

//       <Stack.Screen
//         name={screens.global.imagenFullScreen}
//         component={ImageFullScreen}
//         options={{ headerShown: false }}
//       />
//     </Stack.Group>
//   </Stack.Navigator>
// }
