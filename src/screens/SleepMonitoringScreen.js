import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BarChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import colors from '../theme/colors';

const screenWidth = Dimensions.get('window').width;

export default function SleepMonitoringScreen({ navigation }) {
  const [isSleeping, setIsSleeping] = useState(false);
  const [sleepStartTime, setSleepStartTime] = useState(null);

  const sleepStats = [
    { label: 'Total Sleep', value: '14.5', unit: 'hrs', icon: 'time', color: colors.purple },
    { label: 'Night Sleep', value: '10', unit: 'hrs', icon: 'moon', color: colors.info },
    { label: 'Naps', value: '3', unit: 'times', icon: 'sunny', color: colors.warning },
  ];

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [13.5, 14, 13, 14.5, 15, 14, 14.5],
    }],
  };

  const sleepSessions = [
    {
      id: 1,
      type: 'Night Sleep',
      startTime: '9:00 PM',
      endTime: '7:00 AM',
      duration: '10h 0m',
      quality: 'Excellent',
      icon: 'moon',
      color: colors.purple,
    },
    {
      id: 2,
      type: 'Morning Nap',
      startTime: '10:30 AM',
      endTime: '12:00 PM',
      duration: '1h 30m',
      quality: 'Good',
      icon: 'sunny',
      color: colors.warning,
    },
    {
      id: 3,
      type: 'Afternoon Nap',
      startTime: '2:00 PM',
      endTime: '4:00 PM',
      duration: '2h 0m',
      quality: 'Good',
      icon: 'partly-sunny',
      color: colors.info,
    },
  ];

  const environmentFactors = [
    { id: 1, factor: 'Room Temperature', value: '22°C', icon: 'thermometer', status: 'Optimal' },
    { id: 2, factor: 'Noise Level', value: 'Low', icon: 'volume-low', status: 'Good' },
    { id: 3, factor: 'Light Level', value: 'Dark', icon: 'moon', status: 'Perfect' },
  ];

  const handleSleepToggle = () => {
    if (!isSleeping) {
      setSleepStartTime(new Date());
      setIsSleeping(true);
    } else {
      setIsSleeping(false);
      setSleepStartTime(null);
    }
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Sleep Monitoring" 
        subtitle="Track your baby's sleep patterns"
        onProfilePress={() => navigation.navigate('Profile')}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.trackCard}>
          <Text style={styles.trackTitle}>Sleep Tracker</Text>
          <Text style={styles.trackSubtitle}>
            {isSleeping ? 'Baby is sleeping...' : 'Start tracking sleep'}
          </Text>
          
          <TouchableOpacity 
            style={[styles.trackButton, isSleeping && styles.trackButtonActive]}
            onPress={handleSleepToggle}
            activeOpacity={0.8}
          >
            <View style={styles.trackButtonInner}>
              <Ionicons 
                name={isSleeping ? 'stop' : 'moon'} 
                size={40} 
                color={colors.white} 
              />
            </View>
          </TouchableOpacity>
          
          {isSleeping && (
            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>00:45:32</Text>
              <Text style={styles.timerLabel}>Duration</Text>
            </View>
          )}
        </Card>

        <View style={styles.statsRow}>
          {sleepStats.map((stat, index) => (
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

        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Weekly Sleep Trend</Text>
          
          <BarChart
            data={chartData}
            width={screenWidth - 72}
            height={200}
            chartConfig={{
              backgroundColor: colors.white,
              backgroundGradientFrom: colors.white,
              backgroundGradientTo: colors.white,
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(155, 89, 182, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(127, 140, 141, ${opacity})`,
              style: { borderRadius: 16 },
              barPercentage: 0.7,
            }}
            style={styles.chart}
            showValuesOnTopOfBars={true}
            fromZero={true}
          />
          
          <View style={styles.chartFooter}>
            <View style={styles.chartLegend}>
              <View style={[styles.legendDot, { backgroundColor: colors.purple }]} />
              <Text style={styles.legendText}>Hours of sleep</Text>
            </View>
            <Text style={styles.averageText}>Avg: 14.1 hrs</Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Today's Sleep Sessions</Text>
        
        {sleepSessions.map((session) => (
          <Card key={session.id} style={styles.sessionCard}>
            <View style={styles.sessionHeader}>
              <View style={styles.sessionLeft}>
                <View style={[styles.sessionIcon, { backgroundColor: session.color + '20' }]}>
                  <Ionicons name={session.icon} size={24} color={session.color} />
                </View>
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionType}>{session.type}</Text>
                  <Text style={styles.sessionTime}>
                    {session.startTime} - {session.endTime}
                  </Text>
                </View>
              </View>
              <View style={styles.sessionRight}>
                <Text style={styles.sessionDuration}>{session.duration}</Text>
                <View style={[
                  styles.qualityBadge,
                  { backgroundColor: session.quality === 'Excellent' ? colors.lightGreen : colors.lightBlue }
                ]}>
                  <Text style={[
                    styles.qualityText,
                    { color: session.quality === 'Excellent' ? colors.success : colors.info }
                  ]}>
                    {session.quality}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        ))}

        <Text style={styles.sectionTitle}>Sleep Environment</Text>
        
        <Card style={styles.environmentCard}>
          {environmentFactors.map((factor) => (
            <View key={factor.id} style={styles.environmentItem}>
              <View style={styles.environmentLeft}>
                <View style={styles.environmentIcon}>
                  <Ionicons name={factor.icon} size={20} color={colors.info} />
                </View>
                <View>
                  <Text style={styles.environmentFactor}>{factor.factor}</Text>
                  <Text style={styles.environmentValue}>{factor.value}</Text>
                </View>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{factor.status}</Text>
              </View>
            </View>
          ))}
        </Card>

        <Card style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Ionicons name="bulb" size={24} color={colors.accent} />
            <Text style={styles.insightTitle}>Sleep Insights</Text>
          </View>
          <Text style={styles.insightText}>
            Your baby's sleep pattern is consistent with healthy development. The average sleep duration of 14.1 hours is within the recommended range for this age.
          </Text>
        </Card>

        <Card style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Sleep Tips</Text>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
            <Text style={styles.tipItemText}>Maintain consistent bedtime routine</Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
            <Text style={styles.tipItemText}>Keep room temperature between 20-22°C</Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
            <Text style={styles.tipItemText}>Ensure dark and quiet environment</Text>
          </View>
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
  trackCard: {
    alignItems: 'center',
    paddingVertical: 32,
    marginTop: 10,
  },
  trackTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  trackSubtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 24,
  },
  trackButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.purple,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.purple,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  trackButtonActive: {
    backgroundColor: colors.danger,
  },
  trackButtonInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  timerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  timerLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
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
  chartCard: {
    marginTop: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  chartFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  chartLegend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: colors.textLight,
  },
  averageText: {
    fontSize: 12,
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
  sessionCard: {
    marginBottom: 12,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sessionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sessionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  sessionTime: {
    fontSize: 12,
    color: colors.textLight,
  },
  sessionRight: {
    alignItems: 'flex-end',
  },
  sessionDuration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
  },
  qualityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  qualityText: {
    fontSize: 11,
    fontWeight: '600',
  },
  environmentCard: {
    paddingVertical: 8,
  },
  environmentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  environmentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  environmentIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  environmentFactor: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  environmentValue: {
    fontSize: 12,
    color: colors.textLight,
  },
  statusBadge: {
    backgroundColor: colors.lightGreen,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.success,
  },
  insightCard: {
    backgroundColor: colors.lightBlue,
    marginTop: 8,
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
  tipsCard: {
    marginTop: 16,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipItemText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 8,
    flex: 1,
  },
});
