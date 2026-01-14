import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import Card from '../components/Card';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const modules = [
    { 
      id: 1, 
      title: 'Cry Analysis', 
      icon: 'mic', 
      color: colors.primary, 
      bgColor: colors.lightPink,
      screen: 'Cry Analysis',
      description: 'Understand your baby\'s needs'
    },
    { 
      id: 2, 
      title: 'Growth Tracking', 
      icon: 'trending-up', 
      color: colors.success, 
      bgColor: colors.lightGreen,
      screen: 'Growth',
      description: 'Monitor development milestones'
    },
    { 
      id: 3, 
      title: 'Nutrition Guide', 
      icon: 'nutrition', 
      color: colors.warning, 
      bgColor: colors.lightYellow,
      screen: 'Nutrition',
      description: 'Personalized meal plans'
    },
    { 
      id: 4, 
      title: 'Sleep Monitoring', 
      icon: 'moon', 
      color: colors.purple, 
      bgColor: colors.lightBlue,
      screen: 'Sleep',
      description: 'Track sleep patterns'
    },
  ];

  return (
    <View style={styles.container}>
      <Header 
        title="BabyHelper AI" 
        subtitle="Your intelligent parenting companion"
        onProfilePress={() => navigation.navigate('Profile')}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.welcomeCard}>
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            <Ionicons name="heart" size={32} color={colors.white} />
            <Text style={styles.welcomeTitle}>Welcome Back!</Text>
            <Text style={styles.welcomeText}>
              Your baby's well-being is our priority
            </Text>
          </LinearGradient>
        </Card>

        <View style={styles.quickStats}>
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={24} color={colors.info} />
            <Text style={styles.statValue}>8.5h</Text>
            <Text style={styles.statLabel}>Last Sleep</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="restaurant-outline" size={24} color={colors.warning} />
            <Text style={styles.statValue}>6</Text>
            <Text style={styles.statLabel}>Feedings</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="happy-outline" size={24} color={colors.success} />
            <Text style={styles.statValue}>95%</Text>
            <Text style={styles.statLabel}>Health Score</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Core Modules</Text>
        
        <View style={styles.modulesGrid}>
          {modules.map((module) => (
            <TouchableOpacity
              key={module.id}
              style={styles.moduleCard}
              onPress={() => navigation.navigate(module.screen)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: module.bgColor }]}>
                <Ionicons name={module.icon} size={32} color={module.color} />
              </View>
              <Text style={styles.moduleTitle}>{module.title}</Text>
              <Text style={styles.moduleDescription}>{module.description}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Card style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Ionicons name="bulb" size={24} color={colors.accent} />
            <Text style={styles.tipTitle}>Daily Tip</Text>
          </View>
          <Text style={styles.tipText}>
            Babies typically need 14-17 hours of sleep per day. Establish a consistent bedtime routine to help your baby sleep better.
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
  welcomeCard: {
    padding: 0,
    overflow: 'hidden',
    marginTop: 10,
  },
  gradient: {
    padding: 24,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 12,
  },
  welcomeText: {
    fontSize: 14,
    color: colors.white,
    marginTop: 8,
    opacity: 0.9,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 10,
    marginBottom: 16,
  },
  modulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moduleCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 6,
  },
  moduleDescription: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: colors.lightYellow,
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
