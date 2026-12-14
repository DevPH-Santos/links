import { StyleSheet } from "react-native";
import { colors } from "@/styles/colors";

export const styles = StyleSheet.create({

    title:{
        color: colors.green[900],
        fontSize: 32
    },

    container:{
        flex:1,
        padding: 24
    },

    header:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        paddingTop: 24,
        paddingBottom: 24,
    },

    logo:{
        height: 32,
        width: 32
    },

    links:{

        borderTopWidth: 1,
        borderTopColor: colors.gray[800]

    },

    linksContent: {
        gap: 45,
        padding: 24,
        paddingBottom: 100
    }

})