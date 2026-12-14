import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container:{

        flex: 1,
        width: 120,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: colors.gray[900],
        padding: 8,
        borderRadius: 8
    },

    name:{
        fontSize: 16,
        fontWeight: "600",
    },

    icon: {
        textAlign: "center"
    }

})