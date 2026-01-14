import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import colors from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  const babyInfo = {
    name: 'Baby Ahmed',
    age: '6 months',
    gender: 'Male',
    birthDate: 'May 15, 2024',
    weight: '7.2 kg',
    height: '68 cm',
  };

  const settingsOptions = [
    { id: 1, title: 'Baby Information', icon: 'person', screen: null },
    { id: 2, title: 'Notifications', icon: 'notifications', screen: null },
    { id: 3, title: 'Language', icon: 'language', value: 'English', screen: null },
    { id: 4, title: 'Units', icon: 'calculator', value: 'Metric', screen: null },
    { id: 5, title: 'Privacy & Security', icon: 'shield-checkmark', screen: null },
    { id: 6, title: 'Help & Support', icon: 'help-circle', screen: null },
    { id: 7, title: 'About', icon: 'information-circle', screen: null },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={48} color={colors.white} />
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color={colors.white} />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.babyName}>{babyInfo.name}</Text>
          <Text style={styles.babyAge}>{babyInfo.age} old</Text>
          
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Ionicons name="calendar" size={20} color={colors.primary} />
              <Text style={styles.infoLabel}>Birth Date</Text>
              <Text style={styles.infoValue}>{babyInfo.birthDate}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="male-female" size={20} color={colors.info} />
              <Text style={styles.infoLabel}>Gender</Text>
              <Text style={styles.infoValue}>{babyInfo.gender}</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Settings</Text>
        
        {settingsOptions.map((option) => (
          <Card 
            key={option.id} 
            style={styles.settingCard}
            onPress={() => {}}
          >
            <View style={styles.settingContent}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: colors.lightPink }]}>
                  <Ionicons name={option.icon} size={20} color={colors.primary} />
                </View>
                <Text style={styles.settingTitle}>{option.title}</Text>
              </View>
              <View style={styles.settingRight}>
                {option.value && (
                  <Text style={styles.settingValue}>{option.value}</Text>
                )}
                <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
              </View>
            </View>
          </Card>
        ))}

        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: colors.white,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: 32,
    marginTop: 10,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  babyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  babyAge: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 20,
  },
  infoGrid: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 8,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 24,
    marginBottom: 16,
  },
  settingCard: {
    marginBottom: 12,
  },
  settingContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 14,
    color: colors.textLight,
    marginRight: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    marginBottom: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.danger,
    marginLeft: 8,
  },
  versionText: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: 20,
  },
});
