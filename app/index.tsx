import {Button, Text, View, StyleSheet} from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()


    return(
        <View style={styles.container}>
            <Text style={styles.mainTite}>หน้าแรก</Text>
            <Button title="ไปหน้า คำนวณพื้นที่สี่เหลื่ยม" onPress={() => router.navigate('/square')} />
                <Button title="ไปหน้า คำนวณกิโลเมตรเป็นเมตร" onPress={() => router.navigate('/m')} />
            
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"pink",
        justifyContent: "center",
        alignItems: "center"
    },
    mainTite:{
        fontSize:20,
        fontWeight:"700",
    }
})