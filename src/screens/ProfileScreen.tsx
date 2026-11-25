import { View, StyleSheet } from "react-native";
import ProfileCard from "../components/ProfileCard";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <ProfileCard
                name="Agustín"
                role="Estudiante de Desarrollo de Aplicaciones"
                image="https://drive.google.com/uc?export=view&id=1qxK8X4foDxBtHkzBMmlGN_xo6ang89Se"
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: "center",
        paddingHorizontal: spacing.lg,
    },
});