import Header from '@/components/Header';
import RecipeItem from '@/components/RecipeItem';
import { COLORS } from '@/constants/color';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export interface recipeData {
    id: number;
    name: string;
    cookTimeMinutes: number;
    image: string;
}


const HomeScreen = () => {
    // Random 1 - 30
    const random = Math.floor(Math.random() * 30) + 1;

    const [randomRecipe, setRandomRecipe] = useState<recipeData[]>([]);

    const [recipes, setRecipes] = useState<Record<string, any>>({});

    const getRecipes = async () => {
        const recipe = await axios.get(`https://dummyjson.com/recipes/${random}`);
        setRecipes(recipe.data);
    }

    const getRandomRecipe = async () => {
        const { data } = await axios.get(`https://dummyjson.com/recipes?limit=10&skip=${random}&select=id,name,image,cookTimeMinutes`);
        // console.log(data.recipes);
        setRandomRecipe(data.recipes);
    }

    useEffect(() => {
        getRecipes();
        getRandomRecipe();
    }, [])

    return (
        <LinearGradient colors={[COLORS.background, COLORS.backgroundLight]} style={{ flex: 1 }}
        // rrr

        >
            <Header />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
                <View style={styles.card}>
                    {/* <Image source={require('../../assets/images/react-logo.png')} style={styles.imageFull} /> */}
                    <Image source={{ uri: recipes?.image }} style={styles.imageFull} />

                    <View style={styles.overlay}>
                        <Text style={styles.title}>{recipes?.name}</Text>
                        <Text style={{
                            color: COLORS.white,
                            textShadowColor: COLORS.primary,
                            textShadowRadius: 3,
                            textShadowOffset: { width: 1, height: 1 },
                        }}>{recipes?.cookTimeMinutes} Minutes</Text>
                    </View>
                </View>
                <Text style={styles.randomText}>Random Recipe</Text>
                <FlatList
                    data={randomRecipe}
                    renderItem={({ item }) => <RecipeItem
                        id={item.id}
                        name={item.name}
                        cookTimeMinutes={item.cookTimeMinutes}
                        image={item.image}
                    />}
                    keyExtractor={(item) => item.id.toString()}
                    horizontal
                    contentContainerStyle={{ gap: 8, paddingHorizontal: 15 }}
                    style={{ marginTop: 10 }}
                    showsHorizontalScrollIndicator={false}
                />
            </ScrollView>

        </LinearGradient>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        paddingBottom: 80, // Ruang kosong ekstra di bagian bawah
    },
    container: {
        flex: 1
    },
    imageFull: {
        width: '100%',
        height: 400,
        borderRadius: 25,
        elevation: 15,
    },
    card: {
        position: 'relative',
        marginBottom: 20,
        borderRadius: 12,
    },
    overlay: {
        position: 'absolute',
        bottom: 5,
        left: 16,
    },
    title: {
        fontSize: 23,
        fontWeight: '600',
        color: COLORS.primary,
        marginBottom: 8,
        textShadowColor: COLORS.primary,
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    randomText: {
        fontSize: 20,
        color: COLORS.primary,
        paddingHorizontal: 15,
        letterSpacing: 5,
    }
})

export default HomeScreen