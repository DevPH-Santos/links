import { Image, View, TouchableOpacity, FlatList } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

import { styles } from "./styles"
import { colors } from "@/styles/colors"

import { Link } from "@/app/components/link"
import { Lista } from "@/app/components/lista"

export default function Index() {
    return (
        <View style={styles.container}>

            <View style={styles.header}>

                <Image source={require("@/assets/logo.png")} style={styles.logo}></Image>

                <TouchableOpacity>

                    <MaterialIcons name="add" size={32} color={colors.green[300]} />

                </TouchableOpacity>

            </View>

            <Lista />

            <FlatList
            
                data={["1", "2", "3", "4", "5"]}
                keyExtractor={(item) => item}
                renderItem={() => (

                    <Link name="Rocketseat" url="https://app.rocketseat.com.br/jornada/expo-com-react-native-curso-introdutorio/conteudos" onDetails={() => alert("Clicou")}/>

                )}
            
                style={styles.links}
                contentContainerStyle={styles.linksContent}
                showsVerticalScrollIndicator={false}

            />

        </View>

    )
}