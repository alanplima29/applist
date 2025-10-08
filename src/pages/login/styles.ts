import { Dimensions, StyleSheet } from "react-native";
import theme from "../../global/themes";

export const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.bgScreen,
    },

    boxTop: {
        height: Dimensions.get("window").height / 3,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },

    logo: { width: 120, height: 120 },

    text: {
        marginTop: 12,
        fontSize: 20,
        fontWeight: "600",
        color: theme.colors.gray,
    },

    boxMid: {
        paddingHorizontal: 24,
        gap: 8,
    },

    titleInput: {
        fontSize: 14,
        fontWeight: "500",
        color: theme.colors.gray,
    },

    boxInput: { height: 8 },

    input: {
        borderWidth: 1,
        borderColor: theme.colors.lightGray,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: "#fff",
    },

    boxBottom: {
        padding: 24,
        alignItems: "center",
    },
});
