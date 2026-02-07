import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useRouter } from "expo-router";

export default function Mater() {
    const [KM, setKM] = useState(0)
    const [M, setM] = useState(0)

    function calMater(){
        let result = KM * 1000
        setM(result)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.mainTite}>กิโลเมตร เป็น เมตร</Text>

            <Text>กิโลเมตร {KM} เมตร.ยาว {M} เมตร</Text>

            <TextInput
                style={styles.TextInput}
                placeholder="กรอกความกว้าง"
                value={KM.toString()}
                onChangeText={(m) => setKM(Number(m))}
            />
            <Button title="คำนวณ" onPress={() => calMater()}/>
                <Button title="ไปหน้า คำนวณพื้นที่สี่เหลื่ยม" onPress={() => router.navigate('/square')} />
                <Button title="ไปหน้าแรก" onPress={() => router.navigate('/')} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "pink",
        justifyContent: "center",
        alignItems: "center"
    },
    mainTite: {
        fontSize: 20,
        fontWeight: "700",
    },
    TextInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"black"
    }
})