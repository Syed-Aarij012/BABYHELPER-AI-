import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import colors from '../theme/colors';

export default function NutritionGuideScreen({ navigation }) {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const nutritionStats = [
    { label: 'Calories', value: '650', unit: 'kcal', icon: 'flame', color: colors.danger },
    { label: 'Protein', value: '18', unit: 'g', icon: 'fitness', color: colors.success },
    { label: 'Carbs', value: '85', unit: 'g', icon: 'nutrition', color: colors.warning },
  ];

  const mealPlan = [
    {
      id: 1,
      time: '8:00 AM',
      meal: 'Breakfast',
      items: ['Oatmeal with mashed banana', 'Breast milk'],
      calories: 180,
      icon: 'sunny',
    },
    {
      id: 2,
      time: '11:00 AM',
      meal: 'Mid-Morning Snack',
      items: ['Pureed apple', 'Water'],
      calories: 60,
      icon: 'cafe',
    },
    {
      id: 3,
      time: '1:00 PM',
      meal: 'Lunch',
      items: ['Mashed daal with rice', 'Steamed carrots'],
      calories: 220,
      icon: 'restaurant',
    },
    {
      id: 4,
      time: '4:00 PM',
      meal: 'Afternoon Snack',
      items: ['Yogurt', 'Mashed pear'],
      calories: 90,
      icon: 'ice-cream',
    },
    {
      id: 5,
      time: '7:00 PM',
      meal: 'Dinner',
      items: ['Chicken khichdi', 'Breast milk'],
      calories: 200,
      icon: 'moon',
    },
  ];

  const allergies = [
    { id: 1, name: 'Peanuts', status: 'Not Introduced', color: colors.warning },
    { id: 2, name: 'Eggs', status: 'Safe', color: colors.success },
    { id: 3, name: 'Dairy', status: 'Safe', color: colors.success },
  ];

  const recipes = [
    {
      id: 1,
      name: 'Banana Oatmeal',
      age: '6+ months',
      time: '10 min',
      difficulty: 'Easy',
      image: '🥣',
    },
    {
      id: 2,
      name: 'Vegetable Khichdi',
      age: '8+ months',
      time: '25 min',
      difficulty: 'Medium',
      image: '🍲',
    },
    {
      id: 3,
      name: 'Fruit Puree Mix',
      age: '6+ months',
      time: '5 min',
      difficulty: 'Easy',
      image: '🍎',
    },
  ];

  return (
    <View style={styles.container}>
      <Header 
        title="Nutrition Guide" 
        subtitle="Personalized meal planning"
        onProfilePress={() => navigation.navigate('Profile')}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          {nutritionStats.map((stat, index) => (
            <Card key={index} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <Ionicons name={stat.icon} size={20} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statUnit}>{stat.unit}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>

        <Card style={styles.weekCard}>
          <Text style={styles.weekTitle}>Weekly Meal Plan</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daysScroll}>
            {days.map((day) => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayButton,
                  selectedDay === day && styles.dayButtonActive,
                ]}
                onPress={() => setSelectedDay(day)}
              >
                <Text style={[
                  styles.dayText,
                  selectedDay === day && styles.dayTextActive,
                ]}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Card>

        <Text style={styles.sectionTitle}>Today's Meals</Text>
        
        {mealPlan.map((meal) => (
          <Card key={meal.id} style={styles.mealCard}>
            <View style={styles.mealHeader}>
              <View style={styles.mealLeft}>
                <View style={[styles.mealIcon, { backgroundColor: colors.lightPink }]}>
                  <Ionicons name={meal.icon} size={24} color={colors.primary} />
                </View>
                <View style={styles.mealInfo}>
                  <Text style={styles.mealName}>{meal.meal}</Text>
                  <Text style={styles.mealTime}>{meal.time}</Text>
                </View>
              </View>
              <View style={styles.caloriesBadge}>
                <Text style={styles.caloriesText}>{meal.calories} cal</Text>
              </View>
            </View>
            
            <View style={styles.mealItems}>
              {meal.items.map((item, index) => (
                <View key={index} style={styles.mealItem}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                  <Text style={styles.mealItemText}>{item}</Text>
                </View>
              ))}
            </View>
          </Card>
        ))}

        <Text style={styles.sectionTitle}>Allergy Tracking</Text>
        
        <Card style={styles.allergyCard}>
          {allergies.map((allergy) => (
            <View key={allergy.id} style={styles.allergyItem}>
              <Text style={styles.allergyName}>{allergy.name}</Text>
              <View style={[styles.allergyBadge, { backgroundColor: allergy.color + '20' }]}>
                <Text style={[styles.allergyStatus, { color: allergy.color }]}>
                  {allergy.status}
                </Text>
              </View>
            </View>
          ))}
        </Card>

        <Text style={styles.sectionTitle}>Pakistani Recipes</Text>
        
        {recipes.map((recipe) => (
          <Card key={recipe.id} style={styles.recipeCard} onPress={() => {}}>
            <View style={styles.recipeContent}>
              <Text style={styles.recipeEmoji}>{recipe.image}</Text>
              <View style={styles.recipeInfo}>
                <Text style={styles.recipeName}>{recipe.name}</Text>
                <View style={styles.recipeDetails}>
                  <View style={styles.recipeDetail}>
                    <Ionicons name="time-outline" size={14} color={colors.textLight} />
                    <Text style={styles.recipeDetailText}>{recipe.time}</Text>
                  </View>
                  <View style={styles.recipeDetail}>
                    <Ionicons name="person-outline" size={14} color={colors.textLight} />
                    <Text style={styles.recipeDetailText}>{recipe.age}</Text>
                  </View>
                  <View style={styles.recipeDetail}>
                    <Ionicons name="bar-chart-outline" size={14} color={colors.textLight} />
                    <Text style={styles.recipeDetailText}>{recipe.difficulty}</Text>
                  </View>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
            </View>
          </Card>
        ))}

        <Card style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Ionicons name="information-circle" size={24} color={colors.info} />
            <Text style={styles.tipTitle}>Nutrition Tip</Text>
          </View>
          <Text style={styles.tipText}>
            Introduce new foods one at a time, waiting 3-5 days between each new food to watch for allergic reactions.
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statCard: {
    width: '31%',
    alignItems: 'center',
    paddingVertical: 16,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  statUnit: {
    fontSize: 12,
    color: colors.textLight,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 4,
  },
  weekCard: {
    marginTop: 16,
  },
  weekTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  daysScroll: {
    marginHorizontal: -4,
  },
  dayButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.background,
    marginHorizontal: 4,
  },
  dayButtonActive: {
    backgroundColor: colors.primary,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textLight,
  },
  dayTextActive: {
    color: colors.white,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 24,
    marginBottom: 16,
  },
  mealCard: {
    marginBottom: 12,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mealIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  mealTime: {
    fontSize: 12,
    color: colors.textLight,
  },
  caloriesBadge: {
    backgroundColor: colors.lightYellow,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  caloriesText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.warning,
  },
  mealItems: {
    marginTop: 8,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  mealItemText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 8,
  },
  allergyCard: {
    paddingVertical: 8,
  },
  allergyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  allergyName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  allergyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  allergyStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  recipeCard: {
    marginBottom: 12,
  },
  recipeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recipeEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  recipeInfo: {
    flex: 1,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  recipeDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recipeDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  recipeDetailText: {
    fontSize: 12,
    color: colors.textLight,
    marginLeft: 4,
  },
  tipCard: {
    backgroundColor: colors.lightBlue,
    marginTop: 8,
    marginBottom: 20,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 8,
  },
  tipText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
});
