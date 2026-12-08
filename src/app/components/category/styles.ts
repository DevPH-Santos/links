import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container:{

        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: colors.gray[900],
        padding: 8,
        borderRadius: 8
    },

    name:{
        fontSize: 16,
        fontWeight: "600",
        color: colors.gray[400]
    },

})