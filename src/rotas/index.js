import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../paginas/home/index.js";
import Detalhes from "../paginas/detalhes/index.js";
import PesquisaFilmes from "../paginas/pesquiza/index.js";

export default function Rotas(){
    const stack = createNativeStackNavigator();
    return (
    
    <NavigationContainer>  
        <stack.Navigator>
            <stack.Screen name = "Home" component = {Home}/>
            <stack.Screen name = "Detalhes" component = {Detalhes}/>  
            <stack.Screen name = "pesquisa" component={PesquisaFilmes}/>         
        </stack.Navigator>
    </NavigationContainer>)
}