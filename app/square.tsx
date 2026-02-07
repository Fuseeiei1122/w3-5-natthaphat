import { useState } from "react";
import { Button, StyleSheet, Text, TextInput , View} from "react-native";
import { router, useRouter } from "expo-router";


export default function Square(){
    const [width, setWidth] = useState(0)
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)

    function calSquare(){
        let result = width * lenght
        setArea(result)
    }
    
    return(
        <View style={styles.container}>
            <Text style={styles.mainTite}>คำนวณพื้นที่สี่เหลื่ยม</Text>

            <Text>กว้าง {width} ซม.ยาว {lenght} ซม. พื้นที่คือ {area} ตร.ซม.</Text>

            <TextInput 
                style={styles.TextInput} 
                placeholder="กรอกความกว้าง" 
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />
            <TextInput 
            value={lenght.toString()}
            onChangeText={(l) => setLenght(Number(l))}
            style={styles.TextInput} 
            placeholder="กรอกความยาว" />

            <Button title="คำนวณ" onPress={() => calSquare()}/>

            <Button title="ไปหน้า คำนวณกิโลเมตรเป็นเมตร" onPress={() => router.navigate('/m')} />
            
            <Button title="ไปหน้าแรก" onPress={() => router.navigate('/')} />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1 ,
        backgroundColor:"pink",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    mainTite:{
        fontSize:20,
        fontWeight:"700"
    },
    TextInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"black"
    }
})