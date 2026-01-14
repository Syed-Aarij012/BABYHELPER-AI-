import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import colors from '../theme/colors';

const screenWidth = Dimensions.get('window').width;

export default function GrowthTrackingScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState('weight');

  const metrics = [
    { id: 'weight', label: 'Weight', value: '7.2', unit: 'kg', icon: 'scale', color: colors.primary, percentile: '65th' },
    { id: 'height', label: 'Height', value: '68', unit: 'cm', icon: 'resize', color: colors.info, percentile: '70th' },
    { id: 'head', label: 'Head Circ.', value: '42', unit: 'cm', icon: 'ellipse', color: colors.warning, percentile: '60th' },
  ];

  const milestones = [
    { id: 1, title: 'First Smile', age: '6 weeks', completed: true },
    { id: 2, title: 'Holds Head Up', age: '3 months', completed: true },
    { id: 3, title: 'Rolls Over', age: '4 months', completed: false },
    { id: 4, title: 'Sits Without Support', age: '6 months', completed: false },
  ];

  const chartData = {
    labels: ['1M', '2M', '3M', '4M', '5M', '6M'],
    datasets: [{
      data: [4.2, 5.1, 5.8, 6.4, 6.8, 7.2],
      color: (opacity = 1) => `rgba(255, 107, 157, ${opacity})`,
      strokeWidth: 3,
    }],
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Growth Tracking" 
        subtitle="Monitor your baby's development"
        onProfilePress={() => navigation.navigate('Profile')}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.metricsRow}>
          {metrics.map((metric) => (
            <Card key={metric.id} style={styles.metricCard}>
              <View style={[styles.metricIcon, { backgroundColor: metric.color + '20' }]}>
                <Ionicons name={metric.icon} size={24} color={metric.color} />
              </View>
              <Text style={styles.metricLabel}>{metric.label}</Text>
              <Text style={styles.metricValue}>
                {metric.value} <Text style={styles.metricUnit}>{metric.unit}</Text>
              </Text>
              <Text style={styles.percentile}>{metric.percentile} percentile</Text>
            </Card>
          ))}
        </View>

        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Weight Progress</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
              <Ionicons name="add-circle" size={28} color={colors.primary} />
            </TouchableOpacity>
          </View>
          
          <LineChart
            data={chartData}
            width={screenWidth - 72}
            height={200}
            chartConfig={{
              backgroundColor: colors.white,
              backgroundGradientFrom: colors.white,
              backgroundGradientTo: colors.white,
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(255, 107, 157, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(127, 140, 141, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: colors.primary,
              },
            }}
            bezier
            style={styles.chart}
          />
          
          <View style={styles.whoReference}>
            <Ionicons name="information-circle-outline" size={16} color={colors.info} />
            <Text style={styles.whoText}>Based on WHO Growth Standards</Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Developmental Milestones</Text>
        
        {milestones.map((milestone) => (
          <Card key={milestone.id} style={styles.milestoneCard}>
            <View style={styles.milestoneContent}>
              <View style={[
                styles.milestoneCheck, 
                milestone.completed && styles.milestoneCheckCompleted
              ]}>
                {milestone.completed && (
                  <Ionicons name="checkmark" size={20} color={colors.white} />
                )}
              </View>
              <View style={styles.milestoneInfo}>
                <Text style={[
                  styles.milestoneTitle,
                  milestone.completed && styles.milestoneTitleCompleted
                ]}>
                  {milestone.title}
                </Text>
                <Text style={styles.milestoneAge}>Expected: {milestone.age}</Text>
              </View>
            </View>
          </Card>
        ))}

        <Card style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Ionicons name="analytics" size={24} color={colors.success} />
            <Text style={styles.insightTitle}>Growth Insights</Text>
          </View>
          <Text style={styles.insightText}>
            Your baby is growing well! Weight is in the 65th percentile, showing healthy development. Continue with current feeding schedule.
          </Text>
        </Card>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Measurement</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Weight (kg)</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter weight"
                keyboardType="decimal-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Height (cm)</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter height"
                keyboardType="decimal-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Head Circumference (cm)</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter head circumference"
                keyboardType="decimal-pad"
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  metricCard: {
    width: '31%',
    alignItems: 'center',
    paddingVertical: 16,
  },
  metricIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricLabel: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  metricUnit: {
    fontSize: 14,
    fontWeight: 'normal',
    color: colors.textLight,
  },
  percentile: {
    fontSize: 11,
    color: colors.success,
    marginTop: 4,
  },
  chartCard: {
    marginTop: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  addButton: {
    padding: 4,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  whoReference: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  whoText: {
    fontSize: 12,
    color: colors.textLight,
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 24,
    marginBottom: 16,
  },
  milestoneCard: {
    marginBottom: 12,
  },
  milestoneContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  milestoneCheck: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  milestoneCheckCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  milestoneInfo: {
    flex: 1,
  },
  milestoneTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  milestoneTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textLight,
  },
  milestoneAge: {
    fontSize: 12,
    color: colors.textLight,
  },
  insightCard: {
    backgroundColor: colors.lightGreen,
    marginTop: 8,
    marginBottom: 20,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  insightTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 8,
  },
  insightText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
    width: '85%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  cancelButton: {
    backgroundColor: colors.background,
  },
  saveButton: {
    backgroundColor: colors.primary,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
});
