import { Dimensions, StyleSheet } from "react-native";
const largura = Dimensions.get('window').width / 2


const styles = StyleSheet.create ({ 


      nome: {
        fontSize: 32,
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
      },

    

      fundo:{
        backgroundColor: '#141a29',
        width: '100%',
        height: '100%',

      },

      
      Descricao:{
        fontSize: 35,
        marginTop: 10,
        color: "white",
        textAlign: "center",
      },

      

  

})
export default styles;