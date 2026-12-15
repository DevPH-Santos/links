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
    },

    modal: {

        flex: 1,
        justifyContent: "flex-end"

    },

    modalContent:{

        backgroundColor: colors.gray[900],
        borderTopWidth: 1,
        borderTopColor: colors.gray[800],
        padding: 24,
        paddingBottom: 42

    },

    modalHeader:{

        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 32

    },

    modalCategory:{

        flex: 1,
        fontSize: 16,
        fontWeight: 500,
        color: colors.gray[400]

    },

    modalLinkName:{

        fontSize: 18,
        fontWeight: 600,
        color: colors.gray[200]

    },

    modalUrl:{

        fontSize: 14,
        color: colors.gray[400]

    },

    modalFooter:{

        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 32,
        borderTopWidth: 1,
        borderTopColor: colors.gray[600],
        paddingVertical: 14

    }

})