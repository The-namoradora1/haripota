import { FlatList, Text, View } from "react-native-web";
import { useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";

export default function PesquisaFilmes() {
    const [filmes, setFilmes] = useState([]);
    const route = useRoute();

    useEffect(() => {
        async function buscarFilmes() {
            const response = await fetch `https://hp-api.onrender.com/api/spells?search=${route.params.nome}`;
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                   
                }
            };

            const data = await response.json();
            console.log(data.results);
            setFilmes(data.results);
        }

        buscarFilmes();
    }, []); // Adicionado array vazio para evitar loop infinito

    return (
        <View>
            <FlatList
                data={filmes} // Corrigido para usar o estado 'filmes'
                keyExtractor={(item) => item.id.toString()} // Garantir que o id seja uma string
                renderItem={({ item }) => (
                    <View>
                        <Text>FEITIÇO: {item.name}</Text>
                        <Text>Descrição: {item.description}</Text>
                
                        <image sourse= {{uri}}/>
                    </View>
                )}
            />
        </View>
    );
}
