import {View, Text, Image} from "react-native-web";
import { useRoute } from "@react-navigation/native";
import styles from "./style";





export default function Detalhes() {

    const route = useRoute();


    return (
        
        <View style={styles.fundo}>
            <View>


            </View>
            <Text style={styles.Titulos}> {route.params.nome} </Text>
            <Text style={styles.Descricao}> {route.params.descricao} </Text> 


        </View>
    )

}