import { COLORS } from '@/constants/color';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
    btnBack?: boolean
    title?: string
}

const Header = ({ btnBack = false, title = "Recipe-App" }: Props) => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
            {btnBack && (
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name='arrow-back' size={20} color={COLORS.Active} />
                </TouchableOpacity>
            )}
            <Text style={styles.title}>{title}</Text>
        </View>
    )
}

export default Header


const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: "800",
        color: COLORS.primary,
        letterSpacing: 5,
    }
})