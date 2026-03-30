import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, Image,TextInput,Alert, ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, AntDesign, FontAwesome6 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native'; // bliblioteca para navegação entre telas



export default function Produtos() {

    const navigation = useNavigation()

    const adicionarCarrinho = () => {
        Alert.alert("Sucesso", "Produto adicionado ao carrinho");
    };

    return (

        <SafeAreaView style={styles.container}>
            <StatusBar style="auto" />

            <ScrollView>
            <Text style={styles.titulo}>Nossos Produtos</Text>

            {/* PRODUTO 1 */}
            <View style={styles.card}>
                <Image source={require('../../../assets/cell.webp')} style={styles.imagem} />
                <Text style={styles.nome}>Celular</Text>
                <Text>Preço: R$ 1200</Text>
                <Text style={styles.pix}>PIX: R$ 1100</Text>

                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                />

                <TouchableOpacity style={styles.botao} onPress={adicionarCarrinho}>
                    <Text style={styles.botaoTexto}>Adicionar ao carrinho</Text>
                </TouchableOpacity>
            </View>

            {/* PRODUTO 2 */}
            <View style={styles.card}>
                <Image source={require('../../../assets/pc.webp')} style={styles.imagem} />
                <Text style={styles.nome}>Computador</Text>
                <Text>Preço: R$ 3500</Text>
                <Text style={styles.pix}>PIX: R$ 3200</Text>

                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                />

                <TouchableOpacity style={styles.botao} onPress={adicionarCarrinho}>
                    <Text style={styles.botaoTexto}>Adicionar ao carrinho</Text>
                </TouchableOpacity>
            </View>

            {/* PRODUTO 3 */}
            <View style={styles.card}>
                <Image source={require('../../../assets/relogio_smartwatch_x_watch_preto_com_alexa_1460_1_acdfd0a488affed854938b88c640670c.webp')} style={styles.imagem} />
                <Text style={styles.nome}>Smartwatch</Text>
                <Text>Preço: R$ 500</Text>
                <Text style={styles.pix}>PIX: R$ 450</Text>

                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                />

                <TouchableOpacity style={styles.botao} onPress={adicionarCarrinho}>
                    <Text style={styles.botaoTexto}>Adicionar ao carrinho</Text>
                </TouchableOpacity>
            </View>

            {/* PRODUTO 4 */}
            <View style={styles.card}>
                <Image source={require('../../../assets/camera.avif')} style={styles.imagem} />
                <Text style={styles.nome}>Câmera</Text>
                <Text>Preço: R$ 900</Text>
                <Text style={styles.pix}>PIX: R$ 850</Text>

                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                />

                <TouchableOpacity style={styles.botao} onPress={adicionarCarrinho}>
                    <Text style={styles.botaoTexto}>Adicionar ao carrinho</Text>
                </TouchableOpacity>
            </View>

            {/* PRODUTO 5 */}
            <View style={styles.card}>
                <Image source={require('../../../assets/image-224acc37069842568a859bd4cdd15ab8.webp')} style={styles.imagem} />
                <Text style={styles.nome}>Mouse</Text>
                <Text>Preço: R$ 300</Text>
                <Text style={styles.pix}>PIX: R$ 270</Text>

                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                />

                <TouchableOpacity style={styles.botao} onPress={adicionarCarrinho}>
                    <Text style={styles.botaoTexto}>Adicionar ao carrinho</Text>
                </TouchableOpacity>
            </View>
            </ScrollView>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20
    },

    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20
    },

    card: {
        backgroundColor: '#f2f2f2',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        alignItems: 'center'
    },

    imagem: {
        width: 120,
        height: 120,
        marginBottom: 10,
        resizeMode: 'contain'
    },

    nome: {
        fontWeight: 'bold',
        marginBottom: 5
    },

    pix: {
        color: 'green',
        marginBottom: 10
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        width: 60,
        textAlign: 'center',
        marginBottom: 10,
        padding: 5
    },

    botao: {
        backgroundColor: '#0056b3',
        padding: 10,
        borderRadius: 5,
        width: '100%',
        alignItems: 'center'
    },

    botaoTexto: {
        color: '#fff'
    }
});