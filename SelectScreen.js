import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Picker } from '@react-native-picker/picker';

const recipeData = {
    Select: [],
    Beef: ['Hamburgers', 'Steak', 'Meatloaf'],
    Chicken: ['Grilled Chicken', 'Baked chicken breast', 'Chicken Wrap'],
    Seafood: ['Salmon', 'Fried Haddock', 'Baked Cod'],
    Pasta: ['Spagetti and Meatballs', 'Baked Ziti', 'Fettucini Alfredo'],
    Vegetarian: ['Tossed Salad', 'Veggie Stir Fry', 'Spagetti Squash and Tomato Sauce'],
  };
  
  export default function App() {
    const [selectedCategory, setSelectedCategory] = useState('Breakfast');
    const [recipes, setRecipes] = useState([]);
  
    const handleSelect = () => {
        const categoryRecipes = recipeData[selectedCategory] || [];
        const randomRecipe = categoryRecipes[Math.floor(Math.random() * categoryRecipes.length)];
        setRecipes(randomRecipe ? [randomRecipe] : []);
      };
  
    const handleClear = () => {
        setRecipes([]);
      };
    
    return (
      <View style={styles.container}>
        <Text style={styles.title}>What to have for dinner</Text>
        
        <Picker
          selectedValue={selectedCategory}
          style={styles.picker}
          onValueChange={(itemValue) => setSelectedCategory(itemValue)}
        >
          {Object.keys(recipeData).map((category) => (
            <Picker.Item key={category} label={category} value={category} />
          ))}
        </Picker>
          
        <View style={styles.buttonContainer}>
            <View style={styles.button}>
        <Button title="Show Recipes" onPress={handleSelect} />
        </View>
        <View style={{ marginLeft: 10 }}>

          <Button title="Clear" onPress={handleClear} color="#888" />
        </View>
      </View>
        {recipes.length > 0 && (
          <>
            <Text style={styles.subtitle}>Recipes for {selectedCategory}:</Text>
            <FlatList
              data={recipes}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Text style={styles.recipeItem}>{item}</Text>
              )}
            />
          </>
        )}
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 80,
      paddingHorizontal: 20,
    },
    title: {
      fontSize: 24,
      marginBottom: 10,
      fontWeight: 'bold',
    },
    picker: {
      height: 50,
      margin: 20.
    },
    subtitle: {
      fontSize: 20,
      marginTop: 30,
      fontWeight: '600',
    },
    recipeItem: {
      fontSize: 18,
      paddingVertical: 5,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: 20,
      },
      button: {
        marginRight: 15, // This adds padding between buttons
      }
  });