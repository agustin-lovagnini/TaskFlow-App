import { View, Text, Image, StyleSheet } from "react-native";
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

type ProfileCardProps = {
    name: string;
    role: string;
    image: string;
};

export default function ProfileCard({
    name,
    role,
    image,
}: ProfileCardProps) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: image }} style={styles.avatar} />
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.role}>{role}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    card: {
        backgroundColor: colors.surface,
        padding: spacing.lg,
        borderRadius: spacing.md,
        alignItems: "center",
        gap: spacing.sm,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
    },
    name: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.text,
        textAlign: "center",
    },
    role: {
        fontSize: 16,
        color: colors.secondary,
        textAlign: "center",
    },
});