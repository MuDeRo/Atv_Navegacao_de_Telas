import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, AntDesign, FontAwesome6 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native'; // bliblioteca para navegação entre telas


export default function Home() { //mesmo nome da página

    const navigation = useNavigation(); //variável para navegação entre telas

  return (

    <SafeAreaView style={styles.container}>
    
      <StatusBar style="auto" />
      <Text style={styles.titulo}>Bem Vindo à</Text>

        <Image source={require('../../../assets/logo.jpg')} style={{ width: 200, height: 200, marginBottom: 30 }} >

        </Image>

        <Text style={styles.descricao}>Empresa dedicadas ao projeto, fabricação, montagem e comercialização de aparelhos que utilizam energia elétrica e componentes eletrônicos</Text>
        
      <TouchableOpacity onPress={() => navigation.navigate('Contato')} style={styles.buttonContato}> 
        <Text style={styles.buttonText}>Ir para os Contatos</Text> 
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Produtos')} style={styles.buttonProdutos}> 
        <Text style={styles.buttonText}>Ir para os Produtos</Text> 
      </TouchableOpacity>
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titulo: {
    marginBottom: 50,
    fontSize: 20,
    fontWeight: 'bold'
  },

    buttonContato: {
        backgroundColor: '#0056b3',
        padding: 10,
        borderRadius: 5,
        marginBottom: 20,
        width: 150,
        alignItems: 'center'
        
    },

    buttonText: {
        color: '#fff',
    },

    buttonProdutos: {
        backgroundColor: '#0056b3',
        padding: 10,
        borderRadius: 5,
        marginBottom: 20,
        width: 150,
        alignItems: 'center'
    },

    descricao: {
        textAlign: 'center',
        marginBottom: 30,
        paddingHorizontal: 20
    }

});