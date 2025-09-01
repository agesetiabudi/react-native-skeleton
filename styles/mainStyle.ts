import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container : {
        padding: 60,
        flex: 1,
        width: '100%'
    },
    textHours : {
        fontFamily: 'Poppins-Bold',
        fontSize: 150,
        color: '#FFFFFF',
        textAlign: 'center'
    },
    titleHome : {
        fontFamily: 'Poppins-Bold',
        fontSize: 67,
        color: '#FFFFFF'
    },
    descriptionHome : {
        fontFamily: 'Poppins-Regular',
        color: '#FFFFFF',
        fontSize: 37
    },
    buttonPrimary: {
        backgroundColor : '#FF7300',
        paddingVertical : 20, 
        paddingHorizontal : 80, 
        borderRadius: 32,
    },
    textButton: {
        fontFamily: 'Poppins-Bold',
        color: '#FFFF',
        fontSize: 38,
    },
    titleHeader: {
        fontFamily: 'Poppins-Bold',
        fontSize: 75,
        color: '#FFFFFF'
    },
    descriptionPage : {
        fontFamily: 'Poppins-Regular',
        color: '#FFFFFF',
        fontSize: 27
    },
    buttonSecondary: {
        backgroundColor : '#FFF',
        paddingTop : 20, 
        paddingBottom: 14,
        paddingHorizontal : 60, 
        borderRadius: 32,
        width: '100%',
    },
    textButtonSecondary: {
        fontFamily: 'Poppins-Bold',
        color: '#535353',
        fontSize: 38,
    },
    textPrimary: {
        fontFamily: 'Poppins-Bold',
        color: '#FF7300',
        fontSize: 38,
    }
});

export default styles