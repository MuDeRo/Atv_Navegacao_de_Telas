import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, AntDesign } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';

export default function Contato() {

  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.titulo}>Entre em contato conosco em:</Text>


      <View style={styles.linha}>
        <FontAwesome name="whatsapp" size={20} color="#0056b3" />
        <Text style={styles.texto}>Whatsapp</Text>
      </View>

      <View style={styles.linha}>
        <Feather name="phone-call" size={20} color="#0056b3" />
        <Text style={styles.texto}>Telefone: (11) 1234-5678</Text>
      </View>

      <View style={styles.linha}>
        <Feather name="map-pin" size={20} color="#0056b3" />
        <Text style={styles.texto}>Rua Exemplo, 123 - São Paulo/SP</Text>
      </View>

      <View style={styles.linha}>
        <AntDesign name="question-circle" size={20} color="#0056b3" />
        <Text style={styles.texto}>CNPJ: 12.345.678/0001-90</Text>
      </View>

      <View style={styles.linha}>
        <Entypo name="instagram" size={20} color="#0056b3" />
        <Text style={styles.texto}>Instagram</Text>
      </View>



    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center', // centraliza vertical
    alignItems: 'center' // centraliza horizontal
    
    
  },

  titulo: {
    marginBottom: 70,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    opacity: 0.7
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
    textAlign: 'center',
    borderColor: '#0056b3',
    borderWidth: 3,
    borderRadius: 10,
    padding: 10,
    width: '100%',
    justifyContent: 'center'
    
  },

  texto: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
    textAlign: 'center',
    

  }

});