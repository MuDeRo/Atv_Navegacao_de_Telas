import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./src/screens/home";
import Contato from "./src/screens/contato";
import Produtos from "./src/screens/produtos";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen //definindo a tela, onde o name é o nome da tela, o component é a página que será exibida e options são as opções de configuração da tela
          name="Home"
          component={Home}
          options={{
            title: 'Página Inicial'
          }}
        />

        <Stack.Screen
          name="Contato"
          component={Contato}
          options={{
            title: 'Entre em contato'
          }}
        />

        <Stack.Screen
          name="Produtos"
          component={Produtos}
          options={{
            title: 'Nossos Produtos'
          }}
        />
       
      </Stack.Navigator>
    </NavigationContainer>
  );
}
