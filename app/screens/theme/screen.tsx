import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import GradientBackground from "../../components/GradientBackground";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "../../../styles/mainStyle";
import { Shadow } from "react-native-shadow-2";

export type ThemeScreenProps = NativeStackScreenProps<RootStackParamList , 'ThemeScreen'>

const ThemeScreen : React.FC<ThemeScreenProps> = ({ navigation }) => {
    return (
        <GradientBackground>
            <View style={styles.container}>
                <Text style={styles.titleHome}>Pilih Tema</Text>
                <Text style={styles.descriptionPage}>Bekali dirimu dengan pengetahuan yang tepat untuk lingkungan kerja yang aman, rapi, dan produktif.</Text>

                <View style={{ marginTop: 120 }}>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>Safety (LSR)</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#FF7300" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textPrimary}>Quality</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>Sprint X Letter</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>GE Vernova Way</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>Sustainability</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>LEAN</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>About UNINDO</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                    <View style={{ marginBottom: 40 }}>
                        <Shadow
                            distance={1}
                            startColor="#A1A1A1" 
                            offset={[8, 10]} 
                            style={{ width: '100%', alignSelf: 'stretch' }} 
                        >
                            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.push('ThemeScreen')}>
                                <Text style={styles.textButtonSecondary}>About Indonesia</Text>
                            </TouchableOpacity>
                        </Shadow>
                    </View>
                </View>

                <View style={{ marginTop: 120 }}>
                    <Shadow
                        distance={1}
                        startColor="#9C4600" 
                        offset={[8, 10]} 
                        style={{ width: '100%', alignSelf: 'stretch' }} 
                    >
                        <TouchableOpacity style={{ ...styles.buttonPrimary}} onPress={() => navigation.push('ThemeScreen')}>
                            <Text style={{ ...styles.textButton , textAlign: 'center' }}>Lanjutkan</Text>
                        </TouchableOpacity>
                    </Shadow>
                </View>
            </View>
        </GradientBackground>
    )
}

export default ThemeScreen