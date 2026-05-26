import Header from '@/components/Header'
import { COLORS } from '@/constants/color'
import { Ionicons } from '@expo/vector-icons'
import axios from 'axios'
import { LinearGradient } from 'expo-linear-gradient'
import { useLocalSearchParams } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'

const DetailRecipe = () => {
  const { id } = useLocalSearchParams();

  const [recipe, setRecipe] = useState<Record<string, any>>([]);

  const getRecipe = async () => {
    const { data } = await axios.get(`https://dummyjson.com/recipe/${id}`);
    setRecipe(data);
  }

  useEffect(() => {
    getRecipe();
  }, [])

  return (

    <LinearGradient colors={[COLORS.background, COLORS.backgroundLight]} style={{ flex: 1 }}
    // rrr

    >
      <Header btnBack={true} />
      <ScrollView>
        {/* Image */}
        <View style={styles.container}>
          <View style={styles.card}>
            {/* <Image source={require('../../assets/images/react-logo.png')} style={styles.imageFull} /> */}
            <Image source={{ uri: recipe.image }} style={styles.imageFull} />

            <View style={styles.overlay}>
              <Text style={styles.title}>{recipe.name}</Text>
            </View>
          </View>
        </View>
        {/* Content */}
        <View style={styles.containerContent}>
          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="time" size={20} color={COLORS.Active} />
              <Text style={styles.statValue}>{recipe.cookTimeMinutes}</Text>
              <Text style={styles.statLabel}>Cook time (Minutes)</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="time" size={20} color={COLORS.Active} />
              <Text style={styles.statValue}>{recipe.prepTimeMinutes}</Text>
              <Text style={styles.statLabel}>Prep time (Minutes)</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="people" size={20} color={COLORS.Active} />
              <Text style={styles.statValue}>{recipe.servings}</Text>
              <Text style={styles.statLabel}>Servings</Text>
            </View>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="bar-chart" size={20} color={COLORS.Active} />
              <Text style={styles.statValue}>{recipe.difficulty}</Text>
              <Text style={styles.statLabel}>Difficulty</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="earth" size={20} color={COLORS.Active} />
              <Text style={styles.statValue}>{recipe.cuisine}</Text>
              <Text style={styles.statLabel}>Cuisity</Text>
            </View>
          </View>
          {/* Increments */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name='list' size={16} color={COLORS.Active} />
              <Text style={styles.titleSection}>Ingcrements</Text>
            </View>
            <View style={styles.ingredientsGrid}>
              {recipe.ingredients && recipe.ingredients.map((ingcrement: any, index: number) => (
                <View key={index} style={styles.ingredientCard}>
                  <View style={styles.ingredientNumber}>
                    <Text style={styles.ingredientNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.ingredientText}>{ingcrement}</Text>
                </View>
              ))}
            </View>
          </View>
          {/* Instruction */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name='list' size={16} color={COLORS.Active} />
              <Text style={styles.titleSection}>Instructions</Text>
            </View>
            <View style={styles.ingredientsGrid}>
              {recipe.instructions && recipe.instructions.map((item: any, index: number) => (
                <View key={index} style={styles.ingredientCard}>
                  <View style={styles.ingredientNumber}>
                    <Text style={styles.ingredientNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.ingredientText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>

  )
}

export default DetailRecipe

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
    color: COLORS.white,
    marginBottom: 8,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  containerContent: {
    backgroundColor: COLORS.background,
    borderRadius: 30,
    marginTop: -30,
    paddingTop: 30,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  statsContainer: {
    flexDirection: "row",
    marginBottom: 5,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.Active,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '400',
    color: COLORS.primary,
    textAlign: "center",
  },
  sectionContainer: {
    marginBottom: 32,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    flex: 1,
  },
  titleSection: {
    fontSize: 22,
    fontWeight: '600',
    flex: 1,
  },
  ingredientsGrid: {
    gap: 12,
  },
  ingredientCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.backgroundLight,
    borderRadius: 20,
    padding: 20,
    gap: 16,
    alignItems: 'center',
  },
  ingredientNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.Inactive,
    justifyContent: "center",
    alignItems: "center",
  },
  ingredientNumberText: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.primary,
    textAlign: "center",
  },
  ingredientText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.primary,
    lineHeight: 22,
    textAlign: "left",
  }
});