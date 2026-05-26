import Header from '@/components/Header'
import RecipeItem from '@/components/RecipeItem'
import TagItem from '@/components/TagItem'
import { COLORS } from '@/constants/color'
import axios from 'axios'
import { LinearGradient } from 'expo-linear-gradient'
import { useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'

const RecipeScreen = () => {
  const [recipes, setRecipes] = useState<any[]>([]);

  const [tags, setTags] = useState<string[]>([]);
  const [name, setName] = useState<string>("");


  const getRecipes = async () => {
    try {
      if (!name) {
        const { data } = await axios.get('https://dummyjson.com/recipes?limit=50&select=id,name,image,cookTimeMinutes')
        setRecipes(data.recipes);
      } else {
        const { data } = await axios.get(`https://dummyjson.com/recipes/tag/${name}`)
        setRecipes(data.recipes);
      }
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  }

  const getTags = async () => {
    try {
      const { data } = await axios.get('https://dummyjson.com/recipes/tags');
      setTags(["All", ...data]);
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  }
  const handleChangeRecipe = async (tagName: string) => {
    if (tagName === "All") {
      setName("");
    } else {
      setName(tagName);
    }
  }

  useEffect(() => {
    getRecipes();
    getTags();
  }, [name])

  return (
    <LinearGradient colors={[COLORS.background, COLORS.backgroundLight]} style={{ flex: 1 }} >
      <Header />
      {/* List Tags */}
      <View>
        <FlatList
          data={tags}
          renderItem={({ item }) => (
            <TagItem
              name={item}
              handleChangeRecipe={handleChangeRecipe}
              isActive={name === item || (item === "All" && !name)}
            />
          )}
          keyExtractor={(item) => item}
          horizontal
          contentContainerStyle={{ gap: 8, paddingHorizontal: 15 }}
          style={{ marginVertical: 10 }}
          showsHorizontalScrollIndicator={false}
        />
      </View>


      {/* List Recipe */}
      <View style={{ flex: 1, margin: 10 }}>

        <FlatList
          data={recipes}
          numColumns={2}
          contentContainerStyle={{ gap: 16 }}
          columnWrapperStyle={{ justifyContent: 'space-between', gap: 16 }}
          renderItem={({ item }) => (
            <RecipeItem
              id={item.id}
              name={item.name}
              cookTimeMinutes={item.cookTimeMinutes}
              image={item.image}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
        />

      </View>
    </LinearGradient>
  )
}

export default RecipeScreen