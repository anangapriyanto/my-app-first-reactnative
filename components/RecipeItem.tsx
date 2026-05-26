import { recipeData } from '@/app/(tabs)'
import { COLORS } from '@/constants/color'
import { useRouter } from 'expo-router'
import { FC } from 'react'
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const RecipeItem: FC<recipeData> = ({ id, name, image, cookTimeMinutes }) => {
    const router = useRouter();
    return (
        <TouchableOpacity style={styles.container} onPress={() => router.push(`/recipe/${id}`)}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.image} />
            </View>
            <View style={styles.content}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.time}>{cookTimeMinutes} Minutes</Text>
            </View>
        </TouchableOpacity>
    )
}

export default RecipeItem

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: '100%',
    },
    imageContainer: {
        height: 140,
    },
    container: {
        width: cardWidth,
        backgroundColor: COLORS.Active,
        borderRadius: 16,
        marginBottom: 16,
        elevation: 4,
    },
    content: {
        padding: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.white,
        marginBottom: 6,
        lineHeight: 20,
    },
    time: {
        color: COLORS.white,
    }

})
