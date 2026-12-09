import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container:{

        width: "100%",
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
        width: 60,
        fontSize: 16,
        fontWeight: "600",
    },

    icon: {
        textAlign: "center"
    }

})