import { NativeStackScreenProps } from "@react-navigation/native-stack"
import { RootStackParamList } from "../../../App";
import { Image, Text, TouchableOpacity, View } from "react-native";
import styles from "../../../styles/mainStyle";
import GradientBackground from "../../components/GradientBackground";
import { Shadow } from "react-native-shadow-2";

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'HomeScreen'>;

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => { 
    return (
        <GradientBackground>
            <View style={styles.container}>
                <Image source={require('../../../assets/logo.png')} style={{ width: 485, height: 86 }} />
                <View style={{ marginTop: 200 , justifyContent: "space-between" , flex : 1 }}>
                    <Text style={styles.textHours}>09:40</Text>
                    <View style={{ alignItems : 'center' }}>
                        <Text style={styles.titleHome}>Tekan untuk Mulai !</Text>
                        <Text style={styles.descriptionHome}>Silahkan masukan sidik jari anda untuk memulai</Text>
                        <View style={{ marginTop: 30 }}>
                            <Shadow
                                distance={1}
                                startColor="#9C4600" 
                                offset={[8, 10]} 
                            >
                                <TouchableOpacity style={{ ...styles.buttonPrimary}} onPress={() => navigation.push('ThemeScreen')}>
                                    <Text style={styles.textButton}>Masuk Sebagai Tamu</Text>
                                </TouchableOpacity>
                            </Shadow>
                        </View>
                    </View>
                </View>
            </View>
        </GradientBackground>
    )
}

export default HomeScreen;