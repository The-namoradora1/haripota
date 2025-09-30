import { View, Image } from "react-native";
import React from 'react';
import styles from '../../../style.js';
import Cabecalho from '../../componentes/cabecalho/index.js'
import Pesquisa from '../../componentes/pesquiza/index.js';
import Cartaz from '../../componentes/emcarta/index.js';
import Listaplana from '../../componentes/lista/index.js';
import { FlatList } from "react-native-web";
import { useState, useEffect } from "react";


export default function Home() {

    const [movies, setMovies] = useState([]);

    useEffect(() => {

        async function buscarFilmes() {

            const response = await fetch('https://hp-api.onrender.com/api/spells',{
                method: 'GET',
                headers: {
                    accept: 'application/json',
                   
                }
            });


            const data = await response.json();
            console.log(data);

            setMovies(data);

        };

        buscarFilmes();


    }, [])



    return (<View style={styles.container}>



        <Cabecalho></Cabecalho>

        <Pesquisa></Pesquisa>

        <Cartaz></Cartaz>

        <Image style={styles.imageBanner} source={require('../../../images/hq720.jpg')} />
        <View style={{ width: '100%', height: '60%' }}>
            <FlatList
                data={movies}
                numColumns={1}
                vertical={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (

                    <Listaplana nome={item.name} descricao={item.description} > </Listaplana>


                )}
                
            />
                
     

        </View>
    </View>)


}

