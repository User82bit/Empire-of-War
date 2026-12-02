import { StyleSheet, View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import * as FaIcons from 'react-icons/fa'


export default function Menu() {
    return (
        <View style={styles.conteiner}>
            <Text>Menu</Text>
            <Pressable onPress={() => router.replace("/home")} style={{marginTop: 20, backgroundColor: "#ccc", padding: 10, borderRadius: 5}}>
                <FaIcons.FaHome size={20} color="#464646" />
                <Text>Home</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    conteiner: {
        flex: 1,
        position: "static",
        flexDirection: "column",
        backgroundColor: "#383838bb",
        alignItems: "center",
        justifyContent: "center",
        width: "50dvw",
        height: "50dvh",
    }
})